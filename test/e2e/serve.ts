import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs/out");
const port = Number(process.env.PORT ?? 4173);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

if (!existsSync(root)) {
  console.error(
    "docs/out is missing. Build the docs first: pnpm --filter @antlitz/docs build",
  );
  process.exit(1);
}

function resolveFile(url: string) {
  const pathname = decodeURIComponent(new URL(url, "http://local").pathname);
  const target = path.join(root, pathname);
  if (target !== root && !target.startsWith(root + path.sep)) return undefined;

  return [
    target.replace(/[/\\]$/, "") + ".html",
    path.join(target, "index.html"),
    target,
  ].find((file) => existsSync(file) && statSync(file).isFile());
}

createServer((request, response) => {
  const file = resolveFile(request.url ?? "/");

  if (!file) {
    response.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }

  response.writeHead(200, {
    "content-type": types[path.extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1");
