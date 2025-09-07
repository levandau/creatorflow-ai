# 📥 Git Installation - Detailed Guide

## 🎯 **Bước 1: Download Git**

### **1.1 Mở Trình Duyệt**
1. **Mở** Chrome, Firefox, hoặc Edge
2. **Go to**: [git-scm.com](https://git-scm.com/download/win)
3. **Bạn sẽ thấy** trang download

### **1.2 Download Git**
1. **Click** nút "Download for Windows" (màu xanh)
2. **Chờ** file download xong (khoảng 50MB)
3. **File sẽ** tên `Git-2.xx.x-64-bit.exe`

## 🔧 **Bước 2: Install Git**

### **2.1 Chạy Installer**
1. **Double-click** file vừa download
2. **Nếu có** Windows Security warning → **Click** "More info" → "Run anyway"

### **2.2 Installation Wizard**
1. **Click** "Next" ở màn hình đầu
2. **Chọn** "Use Git from the command line and also from 3rd-party software"
3. **Click** "Next"
4. **Chọn** "Use the OpenSSL library"
5. **Click** "Next"
6. **Chọn** "Checkout Windows-style, commit Unix-style line endings"
7. **Click** "Next"
8. **Chọn** "Use Windows' default console window"
9. **Click** "Next"
10. **Chọn** "Use bundled OpenSSH"
11. **Click** "Next"
12. **Chọn** "Use the OpenSSL library"
13. **Click** "Next"
14. **Chọn** "Enable file system caching"
15. **Click** "Next"
16. **Click** "Install"
17. **Chờ** cài đặt xong (2-3 phút)
18. **Click** "Finish"

## ✅ **Bước 3: Verify Installation**

### **3.1 Mở PowerShell**
1. **Nhấn** `Win + X`
2. **Chọn** "Windows PowerShell" hoặc "Terminal"
3. **Hoặc** nhấn `Win + R`, gõ `powershell`, nhấn Enter

### **3.2 Test Git**
1. **Gõ**: `git --version`
2. **Nếu hiện** version number (ví dụ: `git version 2.42.0.windows.2`) → **Thành công!**
3. **Nếu hiện** "command not found" → **Cần restart** PowerShell

### **3.3 Restart PowerShell**
1. **Đóng** PowerShell
2. **Mở lại** PowerShell
3. **Test** lại: `git --version`

## 🔧 **Bước 4: Configure Git**

### **4.1 Set User Name**
```bash
git config --global user.name "Your Name"
```

### **4.2 Set Email**
```bash
git config --global user.email "your.email@example.com"
```

### **4.3 Verify Config**
```bash
git config --list
```

## 🚀 **Bước 5: Test Git trong Cursor**

### **5.1 Mở Cursor**
1. **Mở** Cursor
2. **Mở** project folder

### **5.2 Test Git Integration**
1. **Click** Git icon ở sidebar (hoặc `Ctrl + Shift + G`)
2. **Nếu hiện** "Initialize Repository" → **Click** để init
3. **Nếu hiện** files → **Git đã hoạt động!**

## 🆘 **Troubleshooting**

### **Issue 1: Git not found after installation**
**Solution**: Restart PowerShell hoặc restart máy tính

### **Issue 2: Permission denied**
**Solution**: Chạy PowerShell as Administrator

### **Issue 3: Installation fails**
**Solution**: 
1. **Disable** antivirus tạm thời
2. **Run** installer as Administrator
3. **Try** download lại

### **Issue 4: Cursor không nhận Git**
**Solution**:
1. **Restart** Cursor
2. **Check** Git path trong Cursor settings
3. **Verify** Git hoạt động trong PowerShell

## ✅ **Success Checklist**

- [ ] Git downloaded successfully
- [ ] Git installed without errors
- [ ] `git --version` shows version number
- [ ] Git configured with name and email
- [ ] Cursor recognizes Git
- [ ] Can initialize repository in Cursor

## 🎉 **Next Steps**

Sau khi Git đã hoạt động:
1. **Tạo** GitHub account
2. **Push** code lên GitHub
3. **Deploy** lên Vercel
4. **Setup** MongoDB Atlas
5. **Get** Gemini API key

## 📞 **Need Help?**

Nếu gặp khó khăn:
1. **Screenshot** lỗi
2. **Copy** error message
3. **Tell me** bước nào bạn đang làm
4. **I'll help** you solve it!
