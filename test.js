const greet = require('./index');

if (greet() === "Hello from GitHub Actions!") {
    console.log("Test Passed");
} else {
    console.error("Test Failed");
    process.exit(1);
}