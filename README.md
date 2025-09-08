# 💕 浪漫QR Code驚喜專案 💕

這是一個專為女朋友設計的浪漫QR Code驚喜網頁！當她掃描QR Code後，會看到一個充滿愛意的互動式網頁。

## ✨ 特色功能

- 🎨 **美麗的愛心動畫** - 背景有飄落的愛心動畫
- 💝 **互動式愛心** - 點擊愛心會出現驚喜彈窗
- 🎵 **背景音樂** - 可以播放浪漫的背景音樂
- 📱 **響應式設計** - 在手機和電腦上都能完美顯示
- 🎉 **驚喜效果** - 多種互動效果和動畫
- 📸 **照片展示區** - 可以加入你們的照片回憶

## 🚀 如何使用

### 1. 基本使用
1. 將所有檔案放在同一個資料夾中
2. 用瀏覽器開啟 `index.html`
3. 使用QR Code生成器將網頁連結轉成QR Code
4. 讓女朋友掃描QR Code即可！

### 2. 自訂內容

#### 修改文字訊息
在 `index.html` 中找到以下區塊並修改：

```html
<div class="love-message">
    <p class="message-text">
        每一天和你在一起都是最美好的時光<br>
        你的笑容是我最大的幸福<br>
        我愛你 ❤️
    </p>
</div>
```

#### 加入照片
在 `index.html` 中找到照片展示區：

```html
<div class="photo-container">
    <div class="photo-placeholder">
        <p>在這裡放入你們的照片</p>
        <p>💕 美好的回憶 💕</p>
    </div>
</div>
```

將 `photo-placeholder` 替換為：

```html
<div class="photo-container">
    <img src="your-photo1.jpg" alt="我們的回憶" style="max-width: 100%; border-radius: 10px; margin: 10px;">
    <img src="your-photo2.jpg" alt="美好時光" style="max-width: 100%; border-radius: 10px; margin: 10px;">
</div>
```

#### 加入背景音樂
1. 準備一個MP3音樂檔案
2. 將檔案命名為 `romantic-music.mp3`
3. 放在與 `index.html` 同一個資料夾中

#### 修改顏色主題
在 `style.css` 中可以修改主要顏色：

```css
/* 主要愛心顏色 */
.heart {
    background: #ff6b9d; /* 修改這個顏色 */
}

/* 標題顏色 */
.title {
    color: #ff6b9d; /* 修改這個顏色 */
}
```

## 🎨 自訂選項

### 修改驚喜彈窗內容
在 `index.html` 中找到：

```html
<div class="modal-content">
    <h2>🎉 驚喜！ 🎉</h2>
    <p>你是我生命中最重要的人</p>
    <p>永遠愛你 ❤️</p>
    <button class="close-btn" onclick="closeSurprise()">關閉</button>
</div>
```

### 修改標題
找到並修改：

```html
<h1 class="title">💕 親愛的 💕</h1>
<p class="subtitle">謝謝你來到這裡</p>
```

## 📱 手機相容性

- ✅ 支援觸控操作
- ✅ 向上滑動顯示驚喜
- ✅ 響應式設計
- ✅ 支援各種螢幕尺寸

## 🎯 互動功能

- **點擊愛心** - 顯示驚喜彈窗
- **播放音樂** - 點擊音樂按鈕
- **向上滑動** - 在手機上向上滑動顯示驚喜
- **鍵盤快捷鍵** - 空白鍵控制音樂，ESC關閉彈窗

## 💡 創意建議

1. **加入更多照片** - 展示你們的美好回憶
2. **自訂音樂** - 選擇對你們有特殊意義的歌曲
3. **修改文字** - 加入你們的專屬情話
4. **改變顏色** - 選擇她喜歡的顏色主題
5. **加入影片** - 可以嵌入YouTube影片連結

## 🔧 技術細節

- 純HTML/CSS/JavaScript
- 無需額外依賴
- 支援現代瀏覽器
- 響應式設計
- 觸控友善

## 💝 讓它更特別

- 在特殊節日使用（生日、紀念日等）
- 加入你們的專屬回憶
- 配合實體禮物一起使用
- 在約會時給她驚喜

---

💕 **希望這個專案能讓你的女朋友感到開心！** 💕
