# 🎨 快速自訂指南

## 📝 修改文字內容

### 1. 修改標題
在 `index.html` 第 15 行：
```html
<h1 class="title">💕 親愛的 💕</h1>
```
改為：
```html
<h1 class="title">💕 [她的名字] 💕</h1>
```

### 2. 修改副標題
在 `index.html` 第 16 行：
```html
<p class="subtitle">謝謝你來到這裡</p>
```
改為：
```html
<p class="subtitle">[你的專屬訊息]</p>
```

### 3. 修改主要訊息
在 `index.html` 第 22-26 行：
```html
<p class="message-text">
    每一天和你在一起都是最美好的時光<br>
    你的笑容是我最大的幸福<br>
    我愛你 ❤️
</p>
```
改為：
```html
<p class="message-text">
    [你的浪漫情話第一行]<br>
    [你的浪漫情話第二行]<br>
    [你的浪漫情話第三行] ❤️
</p>
```

### 4. 修改驚喜彈窗
在 `index.html` 第 48-52 行：
```html
<h2>🎉 驚喜！ 🎉</h2>
<p>你是我生命中最重要的人</p>
<p>永遠愛你 ❤️</p>
```
改為：
```html
<h2>🎉 [驚喜標題] 🎉</h2>
<p>[驚喜訊息第一行]</p>
<p>[驚喜訊息第二行] ❤️</p>
```

## 🎨 修改顏色主題

### 1. 粉色系（預設）
```css
/* 在 style.css 中修改 */
.heart { background: #ff6b9d; }
.title { color: #ff6b9d; }
```

### 2. 紫色系
```css
.heart { background: #9b59b6; }
.title { color: #9b59b6; }
```

### 3. 藍色系
```css
.heart { background: #3498db; }
.title { color: #3498db; }
```

### 4. 綠色系
```css
.heart { background: #2ecc71; }
.title { color: #2ecc71; }
```

## 📸 加入照片

### 1. 單張照片
替換 `index.html` 第 35-39 行：
```html
<div class="photo-container">
    <img src="your-photo.jpg" alt="我們的回憶" style="max-width: 100%; border-radius: 10px; margin: 10px;">
</div>
```

### 2. 多張照片
```html
<div class="photo-container">
    <img src="photo1.jpg" alt="美好回憶1" style="max-width: 100%; border-radius: 10px; margin: 10px;">
    <img src="photo2.jpg" alt="美好回憶2" style="max-width: 100%; border-radius: 10px; margin: 10px;">
    <img src="photo3.jpg" alt="美好回憶3" style="max-width: 100%; border-radius: 10px; margin: 10px;">
</div>
```

### 3. 照片輪播效果
```html
<div class="photo-container">
    <div class="photo-slider">
        <img src="photo1.jpg" alt="回憶1" class="active">
        <img src="photo2.jpg" alt="回憶2">
        <img src="photo3.jpg" alt="回憶3">
    </div>
</div>
```

## 🎵 加入音樂

### 1. 本地音樂檔案
1. 將音樂檔案命名為 `romantic-music.mp3`
2. 放在與 `index.html` 同一個資料夾

### 2. 線上音樂連結
修改 `index.html` 第 44 行：
```html
<source src="romantic-music.mp3" type="audio/mpeg">
```
改為：
```html
<source src="https://example.com/your-music.mp3" type="audio/mpeg">
```

## 💝 浪漫訊息範例

### 生日驚喜
```html
<h1 class="title">🎂 生日快樂！ 🎂</h1>
<p class="subtitle">今天是屬於你的特別日子</p>
<p class="message-text">
    祝你生日快樂，我的寶貝<br>
    願你的每一天都充滿笑容<br>
    我永遠愛你 ❤️
</p>
```

### 紀念日驚喜
```html
<h1 class="title">💕 紀念日快樂 💕</h1>
<p class="subtitle">謝謝你陪我走過這些美好時光</p>
<p class="message-text">
    從相遇到相愛，從相愛到相守<br>
    每一天都因為有你而變得特別<br>
    我愛你，永遠 ❤️
</p>
```

### 求婚驚喜
```html
<h1 class="title">💍 嫁給我好嗎？ 💍</h1>
<p class="subtitle">這是我人生最重要的決定</p>
<p class="message-text">
    我想要和你共度餘生<br>
    想要每天早上醒來都看到你<br>
    你願意嫁給我嗎？ ❤️
</p>
```

### 日常驚喜
```html
<h1 class="title">💕 想你了 💕</h1>
<p class="subtitle">突然很想告訴你</p>
<p class="message-text">
    今天特別想你<br>
    想要給你一個擁抱<br>
    我愛你 ❤️
</p>
```

## 🎯 特殊效果

### 1. 雪花效果
在 `style.css` 中加入：
```css
.snowflake {
    position: fixed;
    top: -10px;
    z-index: 1000;
    user-select: none;
    cursor: default;
    animation-name: snowflakes-fall, snowflakes-shake;
    animation-duration: 10s, 3s;
    animation-timing-function: linear, ease-in-out;
    animation-iteration-count: infinite, infinite;
    animation-play-state: running, running;
}
```

### 2. 彩虹文字
```css
.rainbow-text {
    background: linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3);
    background-size: 400% 400%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: rainbow 3s ease-in-out infinite;
}
```

## 📱 手機優化

### 1. 觸控優化
確保所有按鈕都有足夠的觸控區域：
```css
.interactive-heart {
    min-height: 44px;
    min-width: 44px;
}
```

### 2. 字體大小調整
```css
@media (max-width: 768px) {
    .title { font-size: 1.8rem; }
    .message-text { font-size: 1rem; }
}
```

---

💕 **記得根據你們的關係和喜好來調整內容！** 💕

