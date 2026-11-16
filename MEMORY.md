# 家庭任務管理系統 — 協作記憶

## 目前事實與有效決定

- 倉庫為 `dylanchiang-projects/DC-family-task-manager`；使用 Hono／Workers API、React／Pages 前端、D1 與 KV，目錄為 `apps/api`、`apps/web`、`packages/shared`。
- [AGENTS](AGENTS.md) 是唯一共用規則入口；`legacy/` 是舊 PHP 系統，不恢復歷史 CLAUDE 入口。
- 舊觀測的正式入口是 `https://ftm-api.dylan-chiang.workers.dev` 與 `https://dc-family-task-manager.pages.dev`；本次沒有重新驗證線上狀態。
- 循環任務區分 template 與 instance；生成範圍為未來 90 天。D1 單次最多 100 個綁定參數，批次寫入須分塊，不能假定 ORM 會自動切批。
- Pages 曾因輸出目錄空白而部署成功卻回 404；該 monorepo 的前端產物是 `apps/web/dist`，先檢查 Git 建置設定，避免以另開上傳流程掩蓋設定錯誤。

## 接續工作與限制

- 本輪開始前已有未提交修改；本次沒有發布或操作 Cloudflare。
- 歷史 migration 0004／0005 的待執行說明要對照正式 schema 查證，不能從舊記憶推定仍待遷移並直接重跑。
- 本機 D1 遷移與開發指令可能建立資料庫，不可在 Agent-301／302 執行；授權與外部環境不足時只做不需資料庫的檢查。

## 歷史查找

以下是原檔內帶日期的章節索引，按紀錄日期查找；事件當時的「未提交／未部署」不代表現況。

- [2026-06](docs/archive/MEMORY-before-20261116.md#2026-06-24--cloudflare-pages-git-deploy-404-root-cause)：6 個日期章節，原檔第 24 行起。

[收斂前完整原文](docs/archive/MEMORY-before-20261116.md)（SHA-256：`d479e717a5d09f71d73c3a969d692b148d5a333c91a0fbce6aa51f746e64e106`）。歸檔內的相對路徑以原倉庫根目錄為基準；需要細節時用精確標題／關鍵字搜尋，不預設全文載入。

本檔只改寫現況、有效決定與待接事項；新事件的詳細經過寫入 `docs/memory/YYYY-MM-DD-主題.md`，在此加一行必要連結。沒有長期影響的小修改不另寫記憶。
