# 個人網站與部落格

Astro 建置的純靜態網站，中英雙語，部署在 GitHub Pages：<https://cindragon.github.io>。專案結構、發文方式、多語系與深淺色模式見 `README.md`。

## 指令（Node.js 22.12 以上）

- 安裝與開發：`npm install`、`npm run dev`（localhost:4321）
- 檢查：`npm run check`、`npm run check:i18n`
- 建置與連結檢查：`npm run build`，再執行 `npm run check:links`（建置時需要連得到 Google Fonts）
- 上架文章：`npm run publish -- "<筆記路徑>"`（選擇 git 流程時會開分支、push 並開 PR）

## 限制與慣例

- 介面文字在 `src/i18n/en.ts` 和 `zh.ts`，兩邊的 key 必須一致。
- 新頁面的主體放 `src/components/pages/`，再分別建立英文與 `/zh/` 路由。
- 新增顏色時，`src/styles/global.css` 的兩個深色區塊都要加。
- 連到同網域其他專案網站時，要加進 `scripts/check-links.mjs` 的 `OTHER_PROJECT_SITES`。
- 暫時不要升級 TypeScript 7，`@astrojs/check` 尚未支援。
- 開分支、開 PR，檢查通過後再合併；push 到 `main` 會自動部署。Commit 訊息用英文，README 用繁體中文。

## 交接規則（所有 AI 工具共用）

- 開工前先讀 `HANDOFF.md`（目前進度），並對照 git 狀態與程式碼；不一致時以實際狀況為準，並修正文件。沒有這個檔案就建立一份。
- 收工或 commit 前更新 `HANDOFF.md`：只留現況，沒驗證過的事項標明「未驗證」。
- 指令、架構或慣例有變時，更新本檔。本檔是共用規範的唯一來源；`CLAUDE.md` 只匯入本檔，並放 Claude 專用的內容。
- 不可寫入密鑰、密碼、Token 或個資。
- 這個 repo 是公開的：`HANDOFF.md` 已列入 `.gitignore`，只留在本機，不要 commit。
