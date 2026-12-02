/**
 * ReDoS (Regular Expression Denial of Service) Demonstration & Prevention
 * 
 * This script demonstrates how catastrophic backtracking occurs with a vulnerable
 * regular expression and how to fix it using safe patterns or alternatives.
 */

const vulnerableRegex = /^([a-zA-Z]+)*$/;
const safeRegex = /^[a-zA-Z]+$/;

function measureExecutionTime(regex, input) {
    const start = process.hrtime.bigint();
    try {
        const result = regex.test(input);
        const end = process.hrtime.bigint();
        const durationMs = Number(end - start) / 1_000_000;
        return { result, durationMs };
    } catch (e) {
        return { error: e.message };
    }
}

// A malicious input designed to trigger exponential backtracking in nested quantifiers
// Each 'a' followed by an exclamation mark forces the regex engine to try numerous combinations.
const maliciousInput = "a".repeat(25) + "!";

console.log("=== ReDoS Vulnerability Demonstration ===\n");
console.log(`Testing input length: ${maliciousInput.length} characters\n`);

console.log("1. Testing VULNERABLE Regex: /^([a-zA-Z]+)*$/");
console.log("   (Notice how long this takes due to catastrophic backtracking...)");

const vulnResult = measureExecutionTime(vulnerableRegex, maliciousInput);
if (vulnResult.error) {
    console.log(`   Error: ${vulnResult.error}`);
} else {
    console.log(`   Match: ${vulnResult.result}`);
    console.log(`   Time taken: ${vulnResult.durationMs.toFixed(2)} ms\n`);
}

console.log("2. Testing SAFE Regex: /^[a-zA-Z]+$/");
console.log("   (Linear time complexity, immune to ReDoS)");

const safeResult = measureExecutionTime(safeRegex, maliciousInput);
if (safeResult.error) {
    console.log(`   Error: ${safeResult.error}`);
} else {
    console.log(`   Match: ${safeResult.result}`);
    console.log(`   Time taken: ${safeResult.durationMs.toFixed(4)} ms\n`);
}

console.log("Summary:");
console.log("- Avoid nested quantifiers like (a+)* or (a|a)+ which cause exponential backtracking.");
console.log("- Always validate input lengths before passing them to complex regular expressions.");
