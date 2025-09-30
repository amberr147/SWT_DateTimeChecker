# 📅 Enhanced Date & Time Validator

A comprehensive React web application for validating dates and times with advanced features and cross-browser testing capabilities.

## 🚀 Live Demo

**🌐 Production Deployment**: [https://dtchman.netlify.app](https://dtchman.netlify.app)

## ✨ Key Features

### 📅 **Enhanced Date Input**

- **Flexible Input Format**: Support for `dd/mm/yyyy` text input
- **Calendar Picker**: Interactive calendar popup for date selection
- **Real-time Validation**: Instant feedback with specific error messages
- **Invalid Date Testing**: Allows testing with non-existent dates (e.g., 31/02/2024)

### 🌍 **Multi-Timezone Support**

- Real-time timezone conversion
- Support for 8 major timezones worldwide
- Live clock display in selected timezone

### ✅ **Comprehensive Validation**

- **Day Validation**: Range 1-31 with format checking
- **Month Validation**: Range 1-12 with format checking
- **Year Validation**: Range 1000-9999 with format checking
- **Gregorian Calendar**: Validates actual date existence
- **Detailed Error Messages**: Specific alerts for each validation type

### 🎨 **Modern UI/UX**

- Clean, responsive design
- Glass-morphism effects
- Gradient backgrounds
- Mobile-friendly interface
- Intuitive form controls

## 🛠️ Quick Start

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation & Development

```bash
# Clone repository
git clone <repository-url>
cd chokhoa

# Install dependencies
npm install

# Start development server
npm start
# Opens http://localhost:3000
```

### Production Build

```bash
# Create optimized production build
npm run build

# Files will be in /build directory
```

## 🧪 Testing & Quality Assurance

### Cross-Browser Testing

```bash
# Run comprehensive cross-browser tests
npm run test:cross-browser

# Run teacher demonstration script
npm run demo:teacher

# Run basic React tests
npm test
```

### Supported Browsers

- ✅ **Chrome** (Latest) - 100% Compatible
- ✅ **Firefox** (Latest) - 100% Compatible
- ✅ **Safari** (Latest) - 100% Compatible
- ✅ **Microsoft Edge** (Latest) - 100% Compatible
- ✅ **Mobile Browsers** - iOS Safari, Chrome Mobile

## 📁 Project Structure

```
chokhoa/
├── public/
│   ├── index.html              # HTML template
│   └── favicon.ico             # App icon
├── src/
│   ├── components/
│   │   ├── DateTimeChecker.js  # Main validation component
│   │   └── DateTimeChecker.css # Component styling
│   ├── App.js                  # Root application component
│   ├── App.css                 # Global styles
│   └── index.js                # Application entry point
├── scripts/
│   ├── teacher-demo.js         # Teacher demonstration script
│   └── cross-browser-test.js   # Cross-browser testing
├── COMPLETE_SOLUTION.md        # Detailed technical documentation
├── DEMO_FOR_TEACHER.md        # Teacher demo instructions
└── package.json                # Project configuration
```

## 🎯 Usage Examples

### Basic Date Validation

```
Input: 25/12/2024
Result: ✅ Valid Date & Time
```

### Invalid Date Testing

```
Input: 31/02/2024
Result: ❌ Invalid Date - This date does not exist in the Gregorian calendar
```

### Format Validation

```
Input: 32/01/2024
Alert: "Input data for Day is out of range!"
```

### Time Zone Conversion

```
Date: 25/12/2024
Time: 14:30
Timezone: Asia/Ho_Chi_Minh
Result: Displays local time in ICT timezone
```

## 🔧 Technical Stack

- **Frontend Framework**: React 18.2.0
- **Language**: JavaScript ES6+
- **Styling**: CSS3 (Flexbox, Grid, Animations)
- **Testing**: LambdaTest Selenium Grid
- **Build Tool**: Create React App 5.0.1
- **Deployment**: Netlify
- **Cross-Browser**: Selenium WebDriver 4.35.0

## 🌟 Validation Rules

| Field              | Rules                            | Error Messages                                                                        |
| ------------------ | -------------------------------- | ------------------------------------------------------------------------------------- |
| **Day**            | 1-31, Must be integer            | "Input data for Day is incorrect format!" / "Input data for Day is out of range!"     |
| **Month**          | 1-12, Must be integer            | "Input data for Month is incorrect format!" / "Input data for Month is out of range!" |
| **Year**           | 1000-9999, Must be integer       | "Input data for Year is incorrect format!" / "Input data for Year is out of range!"   |
| **Date Existence** | Must exist in Gregorian calendar | "DD/MM/YYYY is NOT correct date time!"                                                |

## 📱 Responsive Design

- **Desktop**: Optimized for 1200px+ screens
- **Tablet**: Responsive layout for 768px-1199px
- **Mobile**: Mobile-first design for <768px screens
- **Touch-Friendly**: Large buttons and intuitive gestures

## 🚀 Deployment

This application is deployed on **Netlify** with automatic builds from the main branch:

- **URL**: https://dtchman.netlify.app
- **Auto-Deploy**: Enabled on git push
- **Build Command**: `npm run build`
- **Publish Directory**: `build/`

## 📄 License

MIT License - Feel free to use this project for educational purposes.

---

**🎓 Developed for Software Testing Course - FPT University**
