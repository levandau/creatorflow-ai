# 🔧 Git Setup trong Cursor

## 📋 **Step 1: Mở Source Control**

### **Method 1: Click Icon**
1. **Click** vào icon Git ở sidebar bên trái
2. **Hoặc** click vào icon Source Control (branch icon)

### **Method 2: Keyboard Shortcut**
- **Press** `Ctrl + Shift + G`

## 🔧 **Step 2: Initialize Repository**

### **Nếu chưa có Git repository:**
1. **Click** "Initialize Repository"
2. **Chọn** folder hiện tại
3. **Click** "Initialize"

### **Nếu đã có Git repository:**
- Bỏ qua bước này

## ⚙️ **Step 3: Configure Git (Lần đầu)**

### **Mở Command Palette**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Git: Configure User`
3. **Enter** your details:
   ```
   Name: Your Name
   Email: your.email@example.com
   ```

## 📁 **Step 4: Stage Files**

### **Stage All Files**
1. **Click** dấu `+` bên cạnh "Changes"
2. **Hoặc** click `+` bên cạnh từng file

### **Stage Specific Files**
1. **Click** dấu `+` bên cạnh file bạn muốn
2. **Repeat** cho các file khác

## 💾 **Step 5: Commit**

### **Commit Message**
1. **Type** commit message: `Initial commit: CreatorFlow AI app`
2. **Press** `Ctrl + Enter`
3. **Hoặc** click "Commit"

## 🚀 **Step 6: Publish to GitHub**

### **Method 1: Publish Command**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Git: Publish to GitHub`
3. **Select**: "Publish to GitHub public repository"
4. **Enter** repository name: `creatorflow-ai`
5. **Click** "Publish"

### **Method 2: Publish Button**
1. **Click** "Publish Branch" button
2. **Select** "Publish to GitHub"
3. **Enter** repository name: `creatorflow-ai`
4. **Click** "Publish"

## ✅ **Verification**

### **Check GitHub**
1. **Go to** [github.com](https://github.com)
2. **Check** your repositories
3. **Verify** `creatorflow-ai` repository exists
4. **Check** all files are uploaded

### **Check Cursor**
1. **Source Control panel** should show "main" branch
2. **No** uncommitted changes
3. **Sync** status should be up to date
