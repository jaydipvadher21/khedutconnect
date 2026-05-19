import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const rootDir = dirname(fileURLToPath(import.meta.url));

export function getApiProxyTarget() {
  const envPath = resolve(rootDir, "server/.env");

  if (existsSync(envPath)) {
    const content = readFileSync(envPath, "utf8");
    const portMatch = content.match(/^PORT\s*=\s*(\d+)/m);
    if (portMatch) {
      return `http://localhost:${portMatch[1]}`;
    }
  }

  return "http://localhost:5000";
}
