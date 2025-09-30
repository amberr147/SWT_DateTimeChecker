// Load environment variables from .env file
require("dotenv").config();

console.log("🔍 Debugging Environment Variables:");
console.log("=====================================");
console.log(
  `LAMBDATEST_USERNAME: ${
    process.env.LAMBDATEST_USERNAME ? "SET ✅" : "NOT SET ❌"
  }`
);
console.log(
  `LAMBDATEST_ACCESS_KEY: ${
    process.env.LAMBDATEST_ACCESS_KEY ? "SET ✅" : "NOT SET ❌"
  }`
);

if (process.env.LAMBDATEST_USERNAME) {
  console.log(`Username: ${process.env.LAMBDATEST_USERNAME}`);
}

if (process.env.LAMBDATEST_ACCESS_KEY) {
  console.log(
    `Access Key: ${process.env.LAMBDATEST_ACCESS_KEY.substring(0, 20)}...`
  );
}

console.log("\n📁 Environment file check:");
const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "..", ".env");
if (fs.existsSync(envPath)) {
  console.log("✅ .env file exists");
  const envContent = fs.readFileSync(envPath, "utf8");
  console.log("📄 .env file content:");
  console.log(envContent);
} else {
  console.log("❌ .env file not found");
}

console.log("\n🚀 Ready to test!");

// Test the config
const config = require("../lambdatest.config");
console.log(`\n🔧 Config loaded - Username: ${config.user}`);
console.log(
  `🔧 Config loaded - Key: ${
    config.key ? config.key.substring(0, 20) + "..." : "NOT SET"
  }`
);

if (config.user !== "your_username" && config.key !== "your_access_key") {
  console.log("🎉 Credentials loaded successfully!");
} else {
  console.log("❌ Using default placeholder values. Check your .env file.");
}
