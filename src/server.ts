import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createClient } from "./core/http.js";
import { registerPrompts } from "./core/prompts.js";
import { registerTools } from "./core/tools.js";
import { baseUrls } from "./config.js";
import { prompts } from "./prompts.js";
import { type Api, tools } from "./tools.js";

export const VERSION = "0.1.10";

export function makeApi(urls = baseUrls(), fetchImpl?: typeof fetch): Api {
  const ua = `student-citations-mcp/${VERSION}${urls.email ? ` (mailto:${urls.email})` : ""}`;
  return {
    crossref: createClient({ baseUrl: urls.crossref, headers: { "User-Agent": ua }, fetchImpl, retries: 2 }),
    openLibrary: createClient({ baseUrl: urls.openLibrary, headers: { "User-Agent": ua }, fetchImpl, retries: 2 }),
    arxiv: createClient({
      baseUrl: urls.arxiv,
      headers: { "User-Agent": ua, Accept: "application/atom+xml" },
      fetchImpl,
      retries: 2,
    }),
    web: createClient({
      baseUrl: "",
      headers: { "User-Agent": ua, Accept: "text/html,application/xhtml+xml" },
      fetchImpl,
    }),
  };
}

export function createServer(api: Api = makeApi()): McpServer {
  const server = new McpServer({ name: "student-citations-mcp", version: VERSION });
  registerTools(server, tools, api);
  registerPrompts(server, prompts);
  return server;
}
