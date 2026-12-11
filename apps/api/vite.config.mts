import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [cloudflare()],
	// 沿用 Wrangler 時代的本機埠，前端與測試仍指向 http://localhost:8787
	server: { port: 8787 },
});
