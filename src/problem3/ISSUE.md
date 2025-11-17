# WalletPage Component Review

## A. Issues / Anti-patterns / Inefficiencies

### 1) `getPriority` is redefined on every render

```ts
const getPriority = (blockchain: any): number => { ... }
```

- Problem: Function recreated on every render. Wasteful in combination with `useMemo` and `.filter/.sort`.
- Fix: Move outside the component or memoize.

---

### 2) Filtering logic in `sortedBalances` is buggy

```ts
balances.filter((balance: WalletBalance) => {
  const balancePriority = getPriority(balance.blockchain);
  if (lhsPriority > -99) {
    if (balance.amount <= 0) return true;
  }
  return false;
});
```

- `lhsPriority` is undefined → likely a typo.
- Logic unclear: keeps `amount <= 0`? Probably should be `> 0`.
- `.filter` calls `getPriority` repeatedly → inefficient.
- **Fix:** compute priority once and filter properly.

---

### 3) Sorting function is inefficient

```ts
.sort((lhs, rhs) => {
  const leftPriority = getPriority(lhs.blockchain);
  const rightPriority = getPriority(rhs.blockchain);
  if (leftPriority > rightPriority) return -1;
  else if (rightPriority > leftPriority) return 1;
})
```

- Calls `getPriority` twice per comparison → O(n log n) calls.
- Missing `return 0` branch → inconsistent sort behavior.
- **Fix:** precompute priority and sort numerically.

---

### 4) `formattedBalances` is unused

```ts
const formattedBalances = sortedBalances.map(...)
```

- Wasteful computation → remove if not used.

---

### 5) Using `index` as React `key`

```ts
key = { index };
```

- React may unnecessarily re-render if order changes.
- **Fix:** use a stable unique key (e.g., `balance.currency`).

---

### 6) `rows` computed every render

```ts
const rows = sortedBalances.map(...)
```

- Could wrap in `useMemo` to avoid unnecessary computation on re-renders.

---

### 7) Unsafe price lookup

```ts
const usdValue = prices[balance.currency] * balance.amount;
```

- If `prices[balance.currency]` is missing → `NaN`.
- **Fix:** fallback: `prices[balance.currency] ?? 0`.

---

### 8) Missing field in `WalletBalance`

```ts
getPriority(balance.blockchain);
```

- The <b>WalletBalance</b> miss a <b>blockchain</b> field (used).
- **Fix:** add this field into <b>WalletBalance</b> interface.

---

### 9) All code in one block

- All the code is placed in a single block, but it should be split into multiple files, each containing its own object or module.
- **Fix:** split files.

---

### 10) Using `toFixed()` without a precision argument defaults to zero decimals

```ts
balance.amount.toFixed();
```

- It is inappropriate for currency values. This can cause precision loss or inaccurate formatting.
- **Fix:** `toFixed(4)` to maintain accuracy.

---

### 11) `children` is redundant

```ts
const { children, ...rest } = props;
```

- The children prop is unnecessary in this component and should be removed.
- **Fix:** Update the component’s parameters to remove this unused prop.

---
