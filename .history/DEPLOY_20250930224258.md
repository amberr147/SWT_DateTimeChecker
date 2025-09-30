# Deploy & Test Instructions

## 1. Deploy to Vercel

1. **Build the project locally first:**

   ```bash
   npm run build
   ```

2. **Install Vercel CLI:**

   ```bash
   npm i -g vercel
   ```

3. **Deploy to Vercel:**

   ```bash
   vercel --prod
   ```

4. **Note your Vercel URL** (something like https://chokhoa-abc123.vercel.app)

## 2. Update Test Script

1. **Edit scripts/test-deployed.js:**

   - Replace `https://your-app.vercel.app` with your actual Vercel URL

2. **Update package.json script:**
   - The script `test:deployed` is already configured

## 3. Run Cross-Browser Tests

Once deployed, run comprehensive tests:

```bash
# Test deployed app on LambdaTest
npm run test:deployed

# Run all browser tests (after updating URL)
npm run test:lambdatest
```

## 4. Vercel Environment Variables

If needed, add environment variables in Vercel dashboard:

- Go to your project settings
- Add LAMBDATEST_USERNAME and LAMBDATEST_ACCESS_KEY

## 5. Expected Results

✅ React app should work on all browsers:

- Chrome (Windows, macOS)
- Firefox (Windows, macOS)
- Safari (macOS)
- Edge (Windows)
- Chrome Mobile (Android)
- Safari Mobile (iOS)

## 6. Features to Test

- ✅ Real-time clock display
- ✅ Date/time validation
- ✅ Timezone conversion
- ✅ Responsive design
- ✅ Set to Now functionality
- ✅ Clear functionality

Your Date Time Checker is ready for deployment! 🚀
