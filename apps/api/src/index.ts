import http from "node:http";
import { APP_NAME, type HealthResponse } from "@vitalogo/shared";

const PORT = Number(process.env.PORT ?? 4000);

const server = http.createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") {
    const payload: HealthResponse = {
      status: "ok",
      service: `${APP_NAME}-api`,
      timestamp: new Date().toISOString(),
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(payload));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`[@vitalogo/api] listening on http://localhost:${PORT}`);
});
