const fs = require("fs");
const data = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

let p = 0;
const N = data[p++],
  M = data[p++],
  K = data[p++],
  L = data[p++];

const friends = Array.from({ length: N + 1 }, () => new Set());

for (let i = 0; i < M; i++) {
  const x = data[p++],
    y = data[p++];
  friends[x].add(y);
  friends[y].add(x);
}

const kFriends = friends[K];
const candidates = [];

for (let u = 1; u <= N; u++) {
  if (u === K) continue;
  if (kFriends.has(u)) continue;
  candidates.push(u);
}

function mutualCount(a, b) {
  let c = 0;
  for (const f of friends[a]) {
    if (friends[b].has(f)) c++;
  }
  return c;
}

const withMutual = [];
const noMutual = [];

for (const u of candidates) {
  const mutual = mutualCount(K, u);
  const degree = friends[u].size;

  if (mutual > 0) {
    withMutual.push({ u, mutual, degree });
  } else {
    noMutual.push({ u, degree });
  }
}

withMutual.sort((a, b) => {
  if (b.mutual !== a.mutual) return b.mutual - a.mutual;
  if (b.degree !== a.degree) return b.degree - a.degree;
  return a.u - b.u;
});

noMutual.sort((a, b) => {
  if (b.degree !== a.degree) return b.degree - a.degree;
  return a.u - b.u;
});

const ans = [];

for (const x of withMutual) {
  if (ans.length < L) ans.push(x.u);
}
for (const x of noMutual) {
  if (ans.length < L) ans.push(x.u);
}
while (ans.length < L) ans.push(0);

console.log(ans.join(" "));

