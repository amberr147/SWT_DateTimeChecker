// Load environment variables
require("dotenv").config();

const LambdaTestTunnel = require("@lambdatest/node-tunnel");

console.log("🚀 Starting LambdaTest Tunnel...");
console.log("This will allow LambdaTest to access your localhost:3000");

const tunnelInstance = new LambdaTestTunnel();

const options = {
  user: process.env.LAMBDATEST_USERNAME,
  key: process.env.LAMBDATEST_ACCESS_KEY,
  tunnelName: "DateTimeCheckerTunnel",
  verbose: true,
};

console.log(
  `📋 Tunnel options: ${JSON.stringify({ ...options, key: "HIDDEN" }, null, 2)}`
);

tunnelInstance.start(options, (error, status) => {
  if (error) {
    console.error("❌ Failed to start tunnel:", error);
    process.exit(1);
  }

  if (status === false) {
    console.error("❌ Tunnel failed to start");
    process.exit(1);
  }

  console.log("✅ Tunnel started successfully!");
  console.log("🌐 Your localhost is now accessible to LambdaTest");
  console.log("🎯 You can now run: npm run test:single");
  console.log("⏹️  Press Ctrl+C to stop the tunnel");

  // Keep the process running
  process.on("SIGINT", () => {
    console.log("\n🛑 Stopping tunnel...");
    tunnelInstance.stop(() => {
      console.log("✅ Tunnel stopped");
      process.exit(0);
    });
  });
});
