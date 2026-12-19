# 莎士比亞 A to Z｜經典詞彙教學網站

李宥儀｜u11517015｜數位科技概論

教文青學莎士比亞經典詞彙：A 到 Z 各一個詞彙，每個詞彙配一句劇本金句、整句中文翻譯、印象派油畫風格配圖，以及詞彙讀音和金句朗讀兩個 mp3。

**線上網址：** https://u11517015-alt.github.io/shakespeare-words/

## 使用方式
- 本機：直接雙擊 `index.html`。
- 線上：整個資料夾上傳到 GitHub，開啟 GitHub Pages 即可。
- 操作：點字母或按「上一個／下一個」換詞（鍵盤 ← → 也可以），按「聽詞彙」「聽金句」播放，再按一次停止。

## 檔案結構
```
index.html        網站頁面
styles.css        樣式
app.js            互動：選字母、換詞、播放聲音
words.js          26 組資料（用 script 載入，所以本機雙擊也能用）
素材清單.csv       26 組資料與所有檔名
SPEC.md           規格
AGENTS.md         製作守則
PROGRESS.md       進度與驗證紀錄
assets/images/    配圖，檔名如 a-ambition.jpg
assets/audio/     音檔，檔名如 a-ambition-word.mp3、a-ambition-quote.mp3
```

## 換成自己的錄音或圖片
把錄音轉成 mp3，用一樣的檔名（例如 `m-mercy-quote.mp3`）放進 `assets/audio/` 覆蓋舊檔即可，不用改程式。圖片也一樣，放進 `assets/images/` 覆蓋同名的 .jpg。

## 素材說明
- 金句：莎士比亞原文，屬公有領域；中文翻譯為自行翻譯。
- 音檔：以英文語音合成產生的真實 mp3 檔，可自行換成錄音。
- 配圖：以程式繪製的原創圖片，用印象派筆觸風格呈現每個詞彙的意思，圖中不含文字。
