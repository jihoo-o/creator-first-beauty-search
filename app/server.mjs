import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const apiKey = process.env.FIRECRAWL_API_KEY;

async function firecrawlSearch(query) {
  const response = await fetch("https://api.firecrawl.dev/v1/search", {
    method: "POST",
    headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      limit: 10,
      scrapeOptions: { formats: ["markdown"], onlyMainContent: true }
    })
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || `Firecrawl HTTP ${response.status}`);
  return payload;
}

async function search(query) {
  if (!apiKey) throw new Error("FIRECRAWL_API_KEY가 설정되지 않았습니다.");
  const [creator, oliveyoung] = await Promise.all([
    firecrawlSearch(query),
    firecrawlSearch(`site:oliveyoung.co.kr ${query}`)
  ]);
  const results = (payload) => payload.data?.web || payload.data || [];
  const web = results(creator);
  const oyWeb = results(oliveyoung);
  return {
    query,
    as_of: new Date().toISOString(),
    flow: ["sns_discovery", "product_extraction", "oliveyoung_verification", "ranking"],
    sources: web,
    oliveyoung: oyWeb.filter((item) => /oliveyoung\.co\.kr/.test(item.url)),
    note: "Firecrawl live search 결과입니다. 상품 후보는 올리브영 공식 결과와 원문 근거를 함께 확인해야 승격됩니다."
  };
}

function json(res, status, value) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/search") {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      const { query } = JSON.parse(raw || "{}");
      if (!query?.trim()) return json(res, 400, { error: "query가 필요합니다." });
      return json(res, 200, await search(query.trim()));
    }
    if (req.method !== "GET") return json(res, 405, { error: "method not allowed" });
    const requested = new URL(req.url, `http://${req.headers.host}`).pathname;
    const file = requested === "/" ? "index.html" : requested.replace(/^\//, "");
    const body = await readFile(path.join(root, file));
    const type = file.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    res.end(body);
  } catch (error) {
    json(res, 502, { error: error.message });
  }
});

server.listen(port, () => console.log(`Trace Beauty live server: http://127.0.0.1:${port}`));
