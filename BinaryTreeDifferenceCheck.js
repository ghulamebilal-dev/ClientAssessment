const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

let idx = 0;
const n1 = input[idx++];
const expected = input.slice(idx, idx + n1);
idx += n1;

const n2 = input[idx++];
const actual = input.slice(idx, idx + n2);

const len = Math.min(expected.length, actual.length);
const freq = new Map();

for (let i = 0; i < len; i++) {
  const diff = Math.abs(expected[i] - actual[i]);
  if (diff === 0) continue;
  freq.set(diff, (freq.get(diff) || 0) + 1);
}

if (freq.size === 0) {
  console.log(0);
  process.exit(0);
}

const arr = [];
for (const [value, count] of freq.entries()) {
  arr.push({ value, count });
}

arr.sort((a, b) => {
  if (b.count !== a.count) return b.count - a.count;
  return b.value - a.value;
});

let result = "";
for (const item of arr) {
  result += String(item.value).repeat(item.count);
}

console.log(result);
