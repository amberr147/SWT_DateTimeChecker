# Date Time Checker

A beautiful and functional React web application for checking, validating, and analyzing dates and times across different timezones.

## Features

🕒 **Real-time Clock** - Shows current date and time at the top
📅 **Date Validation** - Validate any date input
⏰ **Time Checking** - Optional time input and validation
🌍 **Timezone Support** - Support for multiple timezones including:

- UTC
- New York (EST/EDT)
- Los Angeles (PST/PDT)
- London (GMT/BST)
- Paris (CET/CEST)
- Tokyo (JST)
- Ho Chi Minh (ICT)
- Sydney (AEST/AEDT)

📊 **Detailed Information** - Get comprehensive details about your date:

- Formatted date and time
- Relative time (how far from now)
- Unix timestamp
- Day of year
- Week number
- Weekend detection

🎨 **Beautiful UI** - Modern gradient design with smooth animations
📱 **Responsive** - Works perfectly on desktop and mobile devices

## How to Run

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm start
   ```

3. **Open in Browser**
   The app will automatically open at `http://localhost:3000`

## How to Use

1. **Enter a Date**: Use the date picker to select any date
2. **Add Time (Optional)**: Use the time picker to specify a time
3. **Select Timezone**: Choose from the dropdown list of supported timezones
4. **Check**: Click "Check Date & Time" to validate and get detailed information
5. **Quick Actions**:
   - "Set to Now" - Automatically fills current date and time
   - "Clear" - Resets all inputs

## Project Structure

```
src/
├── components/
│   ├── DateTimeChecker.js    # Main checker component
│   └── DateTimeChecker.css   # Component styles
├── App.js                    # Main app component
├── App.css                   # App styles
├── index.js                  # Entry point
└── index.css                 # Global styles
```

## Technologies Used

- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript features
- **HTML5** - Semantic markup

## Features in Detail

### Date Validation

- Checks if entered date is valid
- Handles leap years correctly
- Supports various date formats

### Time Analysis

- Calculates relative time (past/future)
- Shows exact time differences
- Handles timezone conversions

### Timezone Support

- Real-time timezone conversion
- Shows current time in selected timezone
- Supports major world timezones

### User Experience

- Smooth animations
- Responsive design
- Clear error messages
- Intuitive interface

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React**
