import { bindings, defineConfig, triggers } from "cf/config";

/**
 * 正式環境（cf build／cf deploy 預設的 production 模式）與本機開發（cf dev 的 development 模式）
 * 共用同一個 Worker 名稱與資源，只有變數不同。
 * JWT_SECRET、JWT_REFRESH_SECRET 是線上密鑰，cf deploy 會保留；本機開發讀 .dev.vars。
 * D1 migration 目錄為 src/db/migrations，套用時改用 package.json 的 db:migrate:* 指令。
 */
export default defineConfig(({ mode }) => {
	const isDevelopment = mode === "development";

	return {
		worker: {
			name: "ftm-api",
			compatibilityDate: "2025-01-01",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint: "src/index.ts",
			triggers: [
				triggers.scheduled({
					schedule: "0 1 * * *",
				}),
			],
			env: {
				ENVIRONMENT: bindings.text(isDevelopment ? "development" : "production"),
				...(isDevelopment
					? {}
					: {
							ALLOWED_ORIGINS: bindings.text("https://dc-family-task-manager.pages.dev"),
						}),
				DB: bindings.d1({
					name: "ftm",
					id: "98a7d90d-edad-46ea-9806-b9d09b3145e1",
				}),
				SESSIONS: bindings.kv({
					id: "569ea27912b8430bab8602a231fe20b2",
				}),
				JWT_SECRET: bindings.secret(),
				JWT_REFRESH_SECRET: bindings.secret(),
			},
		},
	};
});
