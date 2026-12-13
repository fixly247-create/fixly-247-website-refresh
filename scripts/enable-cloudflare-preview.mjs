// Enable Cloudflare Workers previews in Nitro's generated Wrangler configuration.
// This runs after the build, because Nitro generates the file afresh each time.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const path = ".output/server/wrangler.json";
if (!existsSync(path)) {
  throw new Error(`Missing ${path}; run vite build before enabling previews`);
}
const config = JSON.parse(readFileSync(path, "utf8"));
config.previews ??= {};
// Enable workers.dev preview URLs on the testing build when no setting exists.
config.preview_urls ??= true;
writeFileSync(path, JSON.stringify(config, null, 2) + "\n");
console.log("Cloudflare preview configuration enabled in " + path);
