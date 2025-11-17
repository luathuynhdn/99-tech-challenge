// formula
export var sum_to_n_a = function (n) {
  // sum(n) = 1 + 2 + 3 + ... + n         (1)
  // sum(n) = (n - 1) + (n - 2) + ... + n (2)
  // 2 * sum(n) = 1 + (n - 1) + 2 + (n - 2) + ... + n + n
  // 2 * sum(n) = n * n + n = n * (n + 1)
  // sum(n) = (n/2) * (n+1)
  if (n < 1) return 0;

  return (n / 2) * (n + 1);
};

// iterative
export var sum_to_n_b = function (n) {
  if (n < 1) return 0;

  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  return sum;
};

// recursion
export var sum_to_n_c = function (n) {
  if (n < 1) return 0;

  return n + sum_to_n_c(n - 1);
};
