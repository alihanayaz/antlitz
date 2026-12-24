import ts from "typescript";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const docsDir = join(import.meta.dirname, "..");
const pkgDir = join(docsDir, "..");
const componentsDir = join(pkgDir, "src", "components");
const probePath = join(componentsDir, "__props_probe.ts");

const parsed = ts.parseJsonConfigFileContent(
  ts.readConfigFile(join(pkgDir, "tsconfig.build.json"), ts.sys.readFile)
    .config,
  ts.sys,
  pkgDir,
);

const sharedVariants = readFileSync(join(componentsDir, "variants.ts"), "utf8");

const barrels = ["components/index.ts", "index.ts"]
  .map((file) => readFileSync(join(pkgDir, "src", file), "utf8"))
  .join("\n");

const publicModules = new Set(
  [...barrels.matchAll(/export \* from "(?:\.|@\/components)\/([\w-]+)"/g)].map(
    (match) => match[1],
  ),
);

const exported = parsed.fileNames
  .filter((file) => file.startsWith(componentsDir))
  .flatMap((file) => {
    const moduleName = file
      .slice(componentsDir.length + 1)
      .replace(/\.tsx?$/, "");
    if (!publicModules.has(moduleName)) return [];

    const source = ts.createSourceFile(
      file,
      readFileSync(file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
    );

    return source.statements
      .filter(
        (statement) =>
          (ts.isTypeAliasDeclaration(statement) ||
            ts.isInterfaceDeclaration(statement)) &&
          statement.name.text.endsWith("Props") &&
          isExported(statement),
      )
      .map((statement) => ({
        name: statement.name.text,
        moduleName,
        file,
        generic: Boolean(statement.typeParameters),
        typeParams: Object.fromEntries(
          (statement.typeParameters ?? [])
            .filter((param) => param.constraint)
            .map((param) => [param.name.text, param.constraint.getText()]),
        ),
      }));
  });

const host = ts.createCompilerHost(parsed.options);
const probeText = exported
  .map(
    (entry) =>
      `import type { ${entry.name} } from "./${entry.moduleName}";\n` +
      `export type Probe_${entry.name} = ${entry.name};`,
  )
  .join("\n");

const readFile = host.readFile.bind(host);
const getSourceFile = host.getSourceFile.bind(host);
host.readFile = (name) => (name === probePath ? probeText : readFile(name));
host.fileExists = (name) => name === probePath || ts.sys.fileExists(name);
host.getSourceFile = (name, ...rest) =>
  name === probePath
    ? ts.createSourceFile(name, probeText, rest[0], true)
    : getSourceFile(name, ...rest);

const program = ts.createProgram(
  [...parsed.fileNames, probePath],
  parsed.options,
  host,
);
const checker = program.getTypeChecker();
const probeSymbol = checker.getSymbolAtLocation(
  program.getSourceFile(probePath),
);

const defaultsByFile = new Map();
const out = {};

for (const probe of checker.getExportsOfModule(probeSymbol)) {
  const entry = exported.find(
    (candidate) => `Probe_${candidate.name}` === probe.getName(),
  );
  if (!entry) continue;

  const props = propsOf(checker.getDeclaredTypeOfSymbol(probe), entry);

  if (entry.generic && props.length === 0) {
    console.log(`props: ${entry.name} did not resolve — skipped`);
    continue;
  }

  out[entry.name.replace(/Props$/, "")] = {
    file: relative(pkgDir, entry.file),
    props,
  };
}

mkdirSync(join(docsDir, "generated"), { recursive: true });
writeFileSync(
  join(docsDir, "generated", "props.json"),
  JSON.stringify(out, null, 2) + "\n",
);
console.log(
  `props: ${Object.keys(out).length} components -> docs/generated/props.json`,
);

function propsOf(type, entry) {
  const own = defaultsOf(entry.file);
  const component = componentDefaults(entry);

  return checker
    .getPropertiesOfType(type)
    .flatMap((prop) => {
      const decl = prop.declarations?.find((declaration) =>
        declaration.getSourceFile().fileName.startsWith(componentsDir),
      );
      if (!decl || prop.getName() === "ref") return [];
      const declFile = decl.getSourceFile();

      const name = prop.getName();
      const declared = decl.type?.getText?.();
      const resolved =
        entry.typeParams[declared] ??
        typeText(checker.getTypeOfSymbolAtLocation(prop, decl));

      return {
        name,
        type: Array.isArray(resolved)
          ? order(resolved, declFile.text, name, decl).join(" | ")
          : tidy(resolved),
        required: !(prop.flags & ts.SymbolFlags.Optional),
        default:
          component[name] ??
          defaultsOf(declFile.fileName)[name] ??
          own[name] ??
          null,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

function tidy(text) {
  return text
    .replace(/\bReact\./g, "")
    .replace(/^(ReactElement|ElementType)<.*>$/, "$1");
}

function typeText(type) {
  const parts = (type.isUnion() ? type.types : [type]).filter(
    (part) => !(part.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)),
  );

  if (parts.length > 1 && parts.every((part) => part.isLiteral())) {
    return parts.map((part) => checker.typeToString(part));
  }

  return checker
    .typeToString(type)
    .replace(/ \| undefined$/, "")
    .replace(/ \| null$/, "");
}

function order(values, src, name, decl) {
  const declared = variantKeys(src, name) ?? literalsOf(decl.type);
  if (declared === null) return values;

  return [
    ...declared.filter((value) => values.includes(value)),
    ...values.filter((value) => !declared.includes(value)),
  ];
}

function literalsOf(node) {
  if (!node || !ts.isUnionTypeNode(node)) return null;
  const members = node.types.map((member) =>
    ts.isLiteralTypeNode(member) && ts.isStringLiteral(member.literal)
      ? `"${member.literal.text}"`
      : null,
  );
  return members.includes(null) ? null : members;
}

function variantKeys(src, name) {
  const block =
    blockAfter(src, `${name}: {`) ?? blockAfter(sharedVariants, `${name} = {`);
  if (block === null) return null;

  return [...block.matchAll(/"?([\w-]+)"?:\s*["[]/g)].map(
    (match) => `"${match[1]}"`,
  );
}

function defaultsOf(fileName) {
  if (!defaultsByFile.has(fileName)) {
    defaultsByFile.set(fileName, readDefaults(program.getSourceFile(fileName)));
  }
  return defaultsByFile.get(fileName);
}

function readDefaults(source) {
  const defaults = {};

  (function visit(node) {
    if (
      ts.isPropertyAssignment(node) &&
      node.name.getText(source) === "defaultVariants" &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      for (const property of node.initializer.properties) {
        if (!ts.isPropertyAssignment(property)) continue;
        const value = literalText(property.initializer);
        if (value !== null) defaults[property.name.getText(source)] ??= value;
      }
    }
    ts.forEachChild(node, visit);
  })(source);

  for (const statement of source.statements) {
    if (ts.isFunctionDeclaration(statement) && isExported(statement)) {
      Object.assign(defaults, bindingDefaults(statement));
    }
  }

  return defaults;
}

function componentDefaults(entry) {
  const name = entry.name.replace(/Props$/, "");
  const component = program
    .getSourceFile(entry.file)
    .statements.find(
      (statement) =>
        ts.isFunctionDeclaration(statement) &&
        statement.name?.text === name &&
        isExported(statement),
    );
  return component ? bindingDefaults(component) : {};
}

function bindingDefaults(declaration) {
  const defaults = {};
  const pattern = declaration.parameters[0]?.name;
  if (!pattern || !ts.isObjectBindingPattern(pattern)) return defaults;

  for (const element of pattern.elements) {
    const key = element.propertyName ?? element.name;
    const value = element.initializer && literalText(element.initializer);
    if (value && (ts.isIdentifier(key) || ts.isStringLiteral(key))) {
      defaults[key.text] = value;
    }
  }

  return defaults;
}

function literalText(node) {
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
  if (node.kind === ts.SyntaxKind.TrueKeyword) return "true";
  if (node.kind === ts.SyntaxKind.FalseKeyword) return "false";
  return null;
}

function isExported(node) {
  return (
    node.modifiers?.some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    ) ?? false
  );
}

function blockAfter(src, opening) {
  const at = src.indexOf(opening);
  return at === -1 ? null : src.slice(at, src.indexOf("}", at));
}
