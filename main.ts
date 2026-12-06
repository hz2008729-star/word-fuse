import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

// WORD FUSE entrypoint for make.fun.
// Serves the self-contained game in index.html and speaks the
// make.fun harness protocol: register a port, answer /healthz,
// and long-poll /done until the session ends.
const root = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(root, "index.html");

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok");
    return;
  }
  if (url.pathname === "/" || url.pathname === "/index.html") {
    try {
      const html = await readFile(indexPath, "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
    } catch {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("index.html not found");
    }
    return;
  }
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("not found");
});

server.listen(0, "0.0.0.0", async () => {
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  console.log(`WORD FUSE listening on ${port}`);
  const envUrl = (process.env.MAKEFUN_ENV_URL ?? "").replace(/\/$/, "");
  if (!envUrl) return;
  try {
    const reg = await fetch(`${envUrl}/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ port }),
    });
    console.log(`register status ${reg.status}`);
  } catch (err) {
    console.error("register failed", err);
  }
  try {
    const done = await fetch(`${envUrl}/done`);
    console.log(`done status ${done.status}`);
  } catch (err) {
    console.error("done poll failed", err);
  }
  server.close();
  process.exit(0);
});
