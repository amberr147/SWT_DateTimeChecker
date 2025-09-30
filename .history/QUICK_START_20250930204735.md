# 🎉 **QUICK START - LambdaTest Demo**

## ⚡ **5 phút để chạy test đầu tiên!**

### **Bước 1: Chuẩn bị credentials** ⚙️

1. Đăng ký tại [lambdatest.com](https://lambdatest.com) (FREE)
2. Lấy **Username** và **Access Key** từ dashboard
3. Set environment variables:

```powershell
$env:LAMBDATEST_USERNAME="your_username_here"
$env:LAMBDATEST_ACCESS_KEY="your_access_key_here"
```

### **Bước 2: Chạy ứng dụng** 🚀

```bash
npm start
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

### **Bước 3: Chọn loại test** 🧪

#### **Option 1: Unit Tests (Nhanh nhất - 30s)**

```bash
npm test -- --watchAll=false
```

#### **Option 2: Single Browser Test (2-3 phút)**

```bash
npm run test:single
```

#### **Option 3: All Browsers Test (5-10 phút)**

```bash
npm run test:cross-browser
```

### **Bước 4: Xem kết quả** 📊

**Console sẽ hiển thị:**

```
✅ Passed: 5
❌ Failed: 1
📈 Success Rate: 83.3%
```

**Dashboard LambdaTest:**

- 🎥 Video recordings
- 📸 Screenshots
- 📝 Detailed logs

---

## 🎯 **Demo Script - Chạy tự động**

Double-click file `run-tests.bat` để mở menu interactive:

```
================================
  DATE TIME CHECKER - LAMBDATEST
================================

📋 Choose testing option:
1. Run Unit Tests (Local)
2. Run Single Browser Test (Chrome)
3. Run Cross-Browser Test (All browsers)
4. Open LambdaTest Dashboard
5. Exit
```

---

## 🧪 **Test Coverage**

### **Browsers tested:**

- ✅ Chrome Windows 10
- ✅ Firefox Windows 10
- ✅ Edge Windows 10
- ✅ Safari macOS
- 📱 Chrome Android (Galaxy S21)
- 📱 Safari iOS (iPhone 13)

### **Features tested:**

- ✅ Date input validation
- ✅ Time input handling
- ✅ Timezone conversion
- ✅ "Set to Now" functionality
- ✅ Clear form function
- ✅ Error handling
- ✅ Responsive design
- ✅ Real-time clock

---

## 🎉 **Expected Results**

### **Successful Test:**

```
🔍 Testing on: Windows 10 - Chrome latest
✅ Page loaded successfully
✅ Header element found
✅ Date input works
✅ Timezone selection works
✅ Check button clicked
✅ Result displayed
✅ Set to Now works
✅ Clear function works
🎉 All tests PASSED on Windows 10 - Chrome
```

### **LambdaTest Dashboard:**

![Dashboard showing test results with green checkmarks]

---

## 🚨 **Troubleshooting**

**Problem: "Please set LambdaTest credentials"**

```powershell
# Solution:
$env:LAMBDATEST_USERNAME="actual_username"
$env:LAMBDATEST_ACCESS_KEY="actual_access_key"
```

**Problem: "Connection refused"**

```bash
# Make sure app is running first:
npm start
# Then run tests in another terminal
```

---

## 🎯 **Ready to go?**

1. ✅ Credentials set?
2. ✅ App running?
3. ✅ Test command ready?

**Let's test!** 🚀

```bash
npm run test:single
```

**Happy Testing!** 🎉
