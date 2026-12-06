# BPX PRO 操作說明書

這個資料夾是一個完整的靜態網站，包含說明書、分頁管理、DXF 正面外觀與韌體的螢幕預覽。目前說明適用於 V1.0.2。

## 本機預覽

在上層專案目錄執行下列指令，再用瀏覽器開啟 `http://localhost:8080/`。

```powershell
python -m http.server 8080 --bind 127.0.0.1 --directory BPX_PRO_MANUAL
```

## 部署到 GitHub Pages

1. 把 `BPX_PRO_MANUAL` 裡的全部內容放到要發布的 GitHub 儲存庫根目錄，包含 `.nojekyll` 與 `assets`。
2. 在儲存庫的 **Settings → Pages → Build and deployment**，將來源設成 **Deploy from a branch**。
3. 選擇上傳網站的分支與 **`/(root)`**，儲存後開啟 Pages 提供的網址。各章可透過網址尾端的 `#quick-start`、`#screens` 等片段分享。

若和現有的韌體更新網頁一起發布，可將整個 `BPX_PRO_MANUAL` 放到該網站的發布目錄下，再從原 Pages 網址開啟 `BPX_PRO_MANUAL/`。

[GitHub Pages 發布來源說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 編輯與更新公開內容

1. 開啟本機預覽，在右上角點選 **分頁管理**，可新增、修改、排序或移除分頁。公開網站直接讀取發布的 `pages.json`。
2. 點 **儲存變更**，保存在目前瀏覽器。瀏覽器之間可透過 **匯出 JSON** 和 **匯入 JSON** 移轉內容。
3. 要讓其他讀者看到修改，將匯出的 `pages.json` 替換網站中的同名檔案，提交到發布分支。**載入發布版** 可在管理視窗切回網站目前提供的分頁。

內容編輯支援 `##` 或 `###` 小標題，`-` 條列與 `1.` 順序項目，空行分段。可用反引號標記螢幕上顯示的字樣，或用成對的 `**` 標記粗體。

在操作說明下方獨立一行輸入 `[[preview:boot]]`，即可加入開機動畫與描述。`[[preview:main,curve,history]]` 會依序顯示三個獨立預覽。可用的名稱也能從內建分頁內容複製。

外觀向量圖取自 `裝置外觀DXF.dxf`。`assets/screens` 的 TFT 預覽與 `assets/animations` 的 160 × 80 GIF 由韌體繪圖程式產生。GIF 會自動循環播放，可個別暫停。系統啟用減少動態效果時，預設顯示靜態畫面。電壓、轉速、量測紀錄與動畫中各步驟的停留時間使用示例資料。USB 有線更新使用實際更新網頁的畫面。
