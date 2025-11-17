import {
  sum_to_n_a,
  sum_to_n_b,
  sum_to_n_c,
} from "./three-ways-to-sum-to-n.js";

// Helper to compute expected sum
function expectedSum(n) {
  return n > 0 ? (n * (n + 1)) / 2 : 0;
}

// Values to test
const testValues = [0, 1, 2, 5, 7, 10, 20, 100];

function testFunction(fn, fnName) {
  for (const n of testValues) {
    const result = fn(n);
    const expected = expectedSum(n);
    if (result === expected) {
      console.log(`✅ ${fnName}(${n}) = ${result}`);
    } else {
      console.log(`❌ ${fnName}(${n}) = ${result}, expected ${expected}`);
    }
  }
}

// Run tests
console.log("Testing sum_to_n_a - formula");
testFunction(sum_to_n_a, "sum_to_n_a");

console.log("\nTesting sum_to_n_b - iterative");
testFunction(sum_to_n_b, "sum_to_n_b");

console.log("\nTesting sum_to_n_c - recursion");
testFunction(sum_to_n_c, "sum_to_n_c");

// Test all implementations return the same result
console.log("\nTesting consistency between all functions");
for (const n of testValues) {
  const a = sum_to_n_a(n);
  const b = sum_to_n_b(n);
  const c = sum_to_n_c(n);
  if (a === b && b === c) {
    console.log(`✅ All functions agree for n=${n} (sum=${a})`);
  } else {
    console.log(`❌ Mismatch for n=${n}: a=${a}, b=${b}, c=${c}`);
  }
}
