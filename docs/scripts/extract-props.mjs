import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const docsDir = join(import.meta.dirname, "..");
const packageDir = join(docsDir, "..");
const componentsDir = join(packageDir, "src/components/");

const { fileNames, options } = ts.parseJsonConfigFileContent(
  ts.readConfigFile(join(packageDir, "tsconfig.build.json"), ts.sys.readFile)
    .config,
  ts.sys,
  packageDir,
);
const program = ts.createProgram(fileNames, options);
const checker = program.getTypeChecker();

const files = new Map(
  program
    .getSourceFiles()
    .filter((file) => file.fileName.startsWith(componentsDir))
    .map((file) => [file, readVariants(file)]),
);

const index = program.getSourceFile(join(packageDir, "src/index.ts"));
const exported = checker.getExportsOfModule(checker.getSymbolAtLocation(index));

const components = Object.fromEntries(
  exported
    .filter(({ name }) => name.endsWith("Props"))
    .map((type) => {
      const name = type.name.replace(/Props$/, "");
      const component = exported.find((symbol) => symbol.name === name);
      return [name, propsOf(type, component)];
    }),
);

mkdirSync(join(docsDir, "generated"), { recursive: true });
writeFileSync(
  join(docsDir, "generated/props.json"),
  JSON.stringify(components, null, 2) + "\n",
);
console.log(
  `props: ${Object.keys(components).length} components -> docs/generated/props.json`,
);

function propsOf(type, component) {
  const declared = checker.getDeclaredTypeOfSymbol(type);
  const parts = declared.isIntersection() ? declared.types : [declared];
  const props = new Map(
    parts
      .flatMap((part) => checker.getPropertiesOfType(part))
      .map((prop) => [prop.name, prop]),
  );
  const ownDefaults = parameterDefaults(component?.valueDeclaration);

  return [...props.values()]
    .flatMap((prop) => {
      const declarations = (prop.declarations ?? []).filter((declaration) =>
        files.has(declaration.getSourceFile()),
      );
      if (declarations.length === 0 || prop.name === "ref") return [];
      const { order, defaults } = files.get(declarations[0].getSourceFile());

      return {
        name: prop.name,
        type: typeText(prop, declarations, order[prop.name]),
        required: !(prop.flags & ts.SymbolFlags.Optional),
        default: ownDefaults[prop.name] ?? defaults[prop.name],
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

function typeText(prop, declarations, order = []) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbol(prop));
  const values = (type.types ?? []).map((member) => member.value);
  const variants = order.filter((name) => values.includes(name));
  if (variants.length > 0) {
    return variants.map((name) => `"${name}"`).join(" | ");
  }

  const written = new Set(
    declarations.map((declaration) =>
      declaration.type
        ? writtenType(declaration.type)
        : checker.typeToString(type),
    ),
  );
  if (written.size === 1) return [...written][0];
  return checker
    .typeToString(checker.getTypeOfSymbol(prop))
    .replace(" | undefined", "");
}

function writtenType(node) {
  const type = checker.getTypeFromTypeNode(node);
  const source = type.isTypeParameter()
    ? type.symbol.declarations[0].constraint
    : node;

  return source
    .getText()
    .replace(/\s+/g, " ")
    .replace(/^\| /, "")
    .replace(/\( (.+), \)/, "($1)")
    .replace(/\w+ extends true \? (.+?) : ([^)]+)/, "$2 | $1")
    .replace(/\bReact\./g, "")
    .replace(/^ReactElement<.*>$/, "ReactElement");
}

function readVariants(file) {
  const order = {};
  const defaults = {};

  (function visit(node) {
    if (ts.isPropertyAssignment(node) && node.name.text === "variants") {
      for (const variant of node.initializer.properties) {
        order[variant.name.text] ??= [...new Set(keysOf(variant))];
      }
    }
    if (ts.isPropertyAssignment(node) && node.name.text === "defaultVariants") {
      for (const { name, initializer } of node.initializer.properties) {
        defaults[name.text] ??= literalText(initializer);
      }
    }
    if (ts.isFunctionDeclaration(node)) {
      Object.assign(defaults, parameterDefaults(node));
    }
    ts.forEachChild(node, visit);
  })(file);

  return { order, defaults };
}

function keysOf(node) {
  if (ts.isObjectLiteralExpression(node)) {
    return node.properties.flatMap((property) =>
      ts.isSpreadAssignment(property)
        ? keysOf(property.expression)
        : property.name.text,
    );
  }
  if (ts.isShorthandPropertyAssignment(node)) {
    return keysOfSymbol(checker.getShorthandAssignmentValueSymbol(node));
  }
  if (ts.isIdentifier(node)) {
    return keysOfSymbol(checker.getSymbolAtLocation(node));
  }
  return keysOf(node.initializer);
}

function keysOfSymbol(symbol) {
  const isImport = symbol.flags & ts.SymbolFlags.Alias;
  const target = isImport ? checker.getAliasedSymbol(symbol) : symbol;
  return keysOf(target.valueDeclaration.initializer);
}

function parameterDefaults(declaration) {
  const elements = declaration?.parameters?.[0]?.name.elements ?? [];
  return Object.fromEntries(
    elements
      .filter((element) => element.initializer)
      .map(({ name, propertyName, initializer }) => [
        (propertyName ?? name).text,
        literalText(initializer),
      ]),
  );
}

function literalText(node) {
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
  if (node.kind === ts.SyntaxKind.TrueKeyword) return "true";
  if (node.kind === ts.SyntaxKind.FalseKeyword) return "false";
  return undefined;
}
