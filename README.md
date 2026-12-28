# 漫遊嶼你 · Roaming Love Island

我們的回憶島嶼 · Our Island of Memories

單一 `index.html` 整合 Three.js、OrbitControls、Tailwind CSS 與相簿資料。照片直接放在 `Album/`，無登入、無後端、無建置步驟，可部署於 GitHub Pages。首次使用需要網路載入固定版本的 Three.js 與 Tailwind CDN。

## 開啟

在此目錄執行 `node server.mjs`，瀏覽 http://127.0.0.1:4173。Windows 可執行「啟動島嶼.ps1」。也可以直接開啟 HTML；建議使用本機伺服器以避免瀏覽器對模組的限制。

## 操作

- 拖曳旋轉；滾輪或雙指縮放；右鍵或雙指拖曳平移。
- 點建築或左側景點清單，視角平滑靠近並開啟相簿。
- 同一景點依日期分頁，照片可放大，使用左右方向鍵與 Escape 操作。
- 切換晨光、晴午、夕照、星夜與晴朗、多雲、小雨、飄雪。
- 選擇公路、高鐵、臺鐵或島內慢遊運具，再選「跟隨」或「車內」；靠近景點會顯示相簿提示。退出跟隨可回復自由旋轉。
- 城市方位依經緯度做視覺化調整，路線為實際可行交通方式的示意，不代表實際軌道、道路或本人搭乘紀錄。新竹與臺南高鐵站到景點仍需轉乘。

## 相簿內容

6 個縣市、14 個景點、15 次造訪、88 張原始照片。照片日期來自檔名；回憶文字依 `description.xlsx` 潤飾，已包含後來補上的 2024 元旦羅東林場林鐵回憶。「臺北交大」依原始檔名歸為臺北，尚未推定具體校區。冬山河與五結海邊保留為同一景點相簿。

新增照片時，放入 `Album/` 並更新 HTML 的 `ALBUM_FILES` 清單；新增日期會自動產生分頁。全新景點需一併補入 `SPOTS` 的城市、簡介與造型設定。檔名格式：`YYYYMMDD 景點名稱-編號.jpg`。

## 公開照片

依專案擁有者要求，照片直接版本控管並公開，任何人均可瀏覽、下載或複製。本網站不提供照片存取限制。移除檔案無法自動移除 Git 歷史中的照片。

## 參考

- 視覺概念：[閱讀塗鴉實驗室的 3D 小島文章](https://read-draw.com/blog/how-to-make-3d-island-with-ai)
- 技術：[Three.js 官方模組與 import maps 說明](https://threejs.org/manual/pages/fundamentals.html)
- 交通：[國道1號](https://www.freeway.gov.tw/Publish.aspx?cnid=1906&p=4617)、[國道5號](https://www.freeway.gov.tw/Publish.aspx?cnid=3009&p=8919)、[宜蘭交通](https://travel.yilan.gov.tw/zh-tw/go-to-yilan/)、[臺灣高鐵](https://www.thsrc.com.tw/)
- 景點簡介：小白宮參考新北市觀光旅遊網；羅東林場參考林業及自然保育署；臺南古蹟參考臺南旅遊網與國家文化資產網，各相簿附參考連結。

照片與私人回憶的權利屬原作者；未授予第三人使用授權。
