# 🐙 GitHub Pages 部署指南

## 🎯 步驟一：創建新倉庫

1. **前往 GitHub**：https://github.com/
2. **點擊 "New repository"**
3. **設定倉庫**：
   - Repository name: `romantic-surprise` (或任何你喜歡的名稱)
   - Description: `浪漫QR Code驚喜網頁`
   - 選擇 **Public** (必須是公開的才能使用GitHub Pages)
   - 不要勾選 "Add a README file"
   - 點擊 "Create repository"

---

## 🎯 步驟二：上傳檔案

### 方法A：使用GitHub網頁上傳
1. 在新建的倉庫頁面，點擊 "uploading an existing file"
2. 將以下檔案拖拽上傳：
   - `index.html`
   - `style.css`
   - `script.js`
   - `photo1.jpg` (你的照片)
   - `README.md`
   - `DEPLOY_GUIDE.md`
   - `QR_CODE_GUIDE.md`
   - `CUSTOMIZE.md`
3. 在下方輸入提交訊息：`Initial commit - 浪漫驚喜網頁`
4. 點擊 "Commit changes"

### 方法B：使用Git命令（如果你熟悉Git）
```bash
# 在你的專案資料夾中執行
git init
git add .
git commit -m "Initial commit - 浪漫驚喜網頁"
git branch -M main
git remote add origin https://github.com/你的用戶名/romantic-surprise.git
git push -u origin main
```

---

## 🎯 步驟三：開啟GitHub Pages

1. **進入倉庫設定**：
   - 在倉庫頁面點擊 "Settings" 標籤
2. **找到Pages設定**：
   - 左側選單找到 "Pages"
3. **設定部署來源**：
   - Source: 選擇 "Deploy from a branch"
   - Branch: 選擇 "main"
   - Folder: 選擇 "/ (root)"
4. **儲存設定**：
   - 點擊 "Save"
5. **等待部署**：
   - 通常需要1-2分鐘

---

## 🎯 步驟四：獲得網址

部署完成後，你會得到網址：
```
https://你的用戶名.github.io/romantic-surprise
```

---

## 📱 生成QR Code

### 使用Google Charts API（最簡單）：
```
https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=https://你的用戶名.github.io/romantic-surprise
```

### 使用線上生成器：
1. **QR Code Generator**：https://www.qr-code-generator.com/
2. **QR Code Monkey**：https://www.qrcode-monkey.com/

---

## 🎨 QR Code美化建議

### 顏色選擇：
- 使用粉色系配合愛心主題
- 選擇她喜歡的顏色
- 保持對比度確保可掃描

### 樣式設計：
- 在QR Code中央加入愛心圖示
- 使用圓角設計
- 加入邊框裝飾

### 大小建議：
- 最小尺寸：2cm x 2cm
- 推薦尺寸：5cm x 5cm
- 列印品質：300 DPI

---

## 📋 測試步驟

### 1. 本地測試
```bash
# 用瀏覽器開啟
start index.html
```

### 2. 線上測試
1. 訪問你的GitHub Pages網址
2. 確認所有功能正常
3. 測試手機相容性

### 3. 手機測試
1. 用手機掃描QR Code
2. 確認網頁正常載入
3. 測試所有互動功能
4. 確認照片正常顯示

### 4. 功能檢查
- ✅ 愛心動畫正常
- ✅ 點擊愛心有驚喜
- ✅ 照片正常顯示
- ✅ 響應式設計正常

---

## 🔧 故障排除

### 網頁無法載入：
- 確認倉庫是Public
- 檢查GitHub Pages設定
- 等待1-2分鐘讓部署完成

### 照片無法顯示：
- 確認照片檔案已上傳
- 檢查檔案名稱是否為 `photo1.jpg`
- 確認檔案路徑正確

### QR Code無法掃描：
- 檢查網址是否正確
- 確認QR Code大小足夠
- 測試不同QR Code生成器

---

## 💡 創意使用方式

### 實體禮物搭配：
- 將QR Code印在卡片上
- 貼在禮物盒上
- 做成書籤或鑰匙圈

### 約會驚喜：
- 在餐廳桌上放置QR Code
- 在電影院座位預先放置
- 在公園長椅上貼上

### 特殊場合：
- 生日派對邀請
- 紀念日驚喜
- 求婚環節使用

---

## 🎉 完成！

部署完成後，你的女朋友就能：
1. 掃描QR Code
2. 看到美麗的粉紅色背景
3. 閱讀你的浪漫訊息
4. 點擊愛心看驚喜
5. 查看你們的照片回憶

💕 **祝你成功創造一個浪漫的驚喜！** 💕

