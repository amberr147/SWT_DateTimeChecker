# 🧪 **LambdaTest Integration Guide**

## 📋 **Hướng dẫn tích hợp LambdaTest với Date Time Checker**

### 🚀 **1. Đăng ký LambdaTest**

1. Truy cập [lambdatest.com](https://lambdatest.com) và đăng ký tài khoản
2. Sau khi đăng ký, vào **Profile** → **Account Settings** → **Password & Security**
3. Copy **Username** và **Access Key**

### ⚙️ **2. Cấu hình Environment**

Tạo file `.env` trong thư mục root:

```bash
LAMBDATEST_USERNAME=your_actual_username
LAMBDATEST_ACCESS_KEY=your_actual_access_key
APP_URL=http://localhost:3000
```

Hoặc set trực tiếp trong PowerShell:

```powershell
$env:LAMBDATEST_USERNAME="your_username"
$env:LAMBDATEST_ACCESS_KEY="your_access_key"
```

### 🎯 **3. Chạy Tests**

#### **Local Unit Tests:**

```bash
npm test
```

#### **Single Browser Test (Chrome Windows):**

```bash
npm run test:single
```

#### **Cross-Browser Test (Tất cả browsers):**

```bash
npm run test:cross-browser
```

#### **E2E Tests:**

```bash
npm run test:e2e
```

### 🌐 **4. Browsers được test:**

#### **Desktop:**

- ✅ Windows 10 - Chrome (latest)
- ✅ Windows 10 - Firefox (latest)
- ✅ Windows 10 - Edge (latest)
- ✅ macOS Monterey - Safari (latest)

#### **Mobile:**

- 📱 Android - Galaxy S21 - Chrome
- 📱 iOS - iPhone 13 - Safari

### 📊 **5. Test Scenarios:**

#### **Functional Tests:**

- ✅ Page loading và title validation
- ✅ Form elements (date, time, timezone inputs)
- ✅ Date validation (valid/invalid dates)
- ✅ Timezone selection và conversion
- ✅ "Set to Now" functionality
- ✅ "Clear" functionality
- ✅ Error handling
- ✅ Result display

#### **UI/UX Tests:**

- 📱 Responsive design trên mobile
- 🎨 CSS animations và transitions
- 🖱️ Button interactions
- 📋 Form usability

#### **Cross-Browser Compatibility:**

- 🌍 Timezone handling across browsers
- 📅 Date picker compatibility
- 🕐 Time input validation
- 🎯 JavaScript functionality consistency

### 🛠️ **6. Files Structure:**

```
├── lambdatest.config.js        # LambdaTest configuration
├── src/
│   ├── __tests__/              # Unit tests
│   │   ├── App.test.js
│   │   └── DateTimeChecker.test.js
│   └── setupTests.js           # Test setup
├── tests/
│   └── e2e/                    # End-to-end tests
│       └── dateTimeChecker.test.js
├── scripts/                    # Test runner scripts
│   ├── cross-browser-test.js   # Multi-browser testing
│   └── single-test.js          # Single browser testing
├── jest.config.js              # Jest configuration
└── .env.example                # Environment template
```

### 📈 **7. Test Reports:**

Sau khi chạy tests, bạn có thể xem:

#### **Console Output:**

- ✅ Real-time test progress
- 📊 Success/failure statistics
- 🎯 Detailed error messages

#### **LambdaTest Dashboard:**

- 🎥 Video recordings của test sessions
- 📸 Screenshots tại mỗi step
- 📝 Detailed logs và network activity
- 🐛 Debug information

### 🔧 **8. Troubleshooting:**

#### **Common Issues:**

**❌ "Please set LambdaTest credentials"**

```bash
# Solution:
$env:LAMBDATEST_USERNAME="your_username"
$env:LAMBDATEST_ACCESS_KEY="your_access_key"
```

**❌ "Connection refused to localhost:3000"**

```bash
# Solution: Start your app first
npm start
# Then in another terminal:
npm run test:single
```

**❌ "Element not found"**

- Check if app is fully loaded
- Increase wait timeouts in test scripts
- Verify element selectors

### 🎉 **9. Advanced Features:**

#### **Parallel Testing:**

Modify `cross-browser-test.js` để chạy parallel:

```javascript
// Run all browsers simultaneously
const promises = config.capabilities.map((cap) => runTestOnCapability(cap));
const results = await Promise.all(promises);
```

#### **Screenshot Comparison:**

Add screenshot capture:

```javascript
await driver.takeScreenshot().then((data) => {
  require("fs").writeFileSync("screenshot.png", data, "base64");
});
```

#### **Custom Test Scenarios:**

Extend tests trong `tests/e2e/` folder với các scenarios riêng.

### 📱 **10. Mobile Testing Tips:**

- 📍 Test touch interactions
- 🔄 Test device orientation changes
- 📐 Verify responsive breakpoints
- ⚡ Check performance on slower devices

### 🎯 **Kết quả mong đợi:**

Sau khi setup thành công, bạn sẽ có:

- ✅ Automated testing trên 6+ browsers/devices
- 📊 Detailed test reports với videos
- 🐛 Bug detection across platforms
- 🚀 CI/CD ready test suite
- 📱 Mobile compatibility validation

---

**🎉 Chúc bạn testing thành công!**

Nếu có vấn đề gì, check LambdaTest dashboard để xem detailed logs và videos của test sessions.
