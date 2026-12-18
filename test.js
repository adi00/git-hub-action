const { add, multiply } = require('./index');

console.log("Running Test Cases...");

// Test 1
if (add(10, 20) === 30) {
    console.log("Test 1 PASS: Addition");
} else {
    console.error("Test 1 FAIL: Addition");
    process.exitCode = 1;
}

// Test 2
if (multiply(5, 5) === 25) {
    console.log("Test 2 PASS: Multiplication");
} else {
    console.error("Test 2 FAIL: Multiplication");
    process.exitCode = 1;
}