import jsonServer from "json-server";
import data from "../db.json" with { type: "json" };

const app = jsonServer.create();
app.use(jsonServer.bodyParser);
app.use(jsonServer.router(data)); // data disimpan di memori

export default function handler(req, res) {
  const url = new URL(req.url, "http://localhost");
  const path = url.searchParams.get("path") ?? "";
  url.searchParams.delete("path");
  req.url = `/${path}${url.search}`;
  Object.defineProperty(req, "query", {
    value: Object.fromEntries(url.searchParams),
    writable: true,
    configurable: true,
  });
  return app(req, res);
}