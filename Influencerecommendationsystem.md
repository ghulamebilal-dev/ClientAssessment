# Influence Recommendation System — Solution Documentation

## Problem Understanding

A social network contains:

- `N` users
- `M` friendship relations
- a query user `K`
- a recommendation quota `L`

Friendship is bidirectional.

The task is to recommend up to `L` users who:

- are **not already friends with K**
- are ranked based on social relevance

---

## Recommendation Rules

### Group 1 — Users with mutual friends

Sort by:

1. Mutual friend count (descending)
2. Total friend count / degree (descending)
3. User ID (ascending)

### Group 2 — Users with zero mutual friends

Used only if quota is not filled.

Sort by:

1. Degree (descending)
2. User ID (ascending)

If fewer than `L` candidates exist, fill remaining slots with `0`.

---

## Solution Approach

The graph is stored using adjacency sets:

- Fast friend lookup
- Efficient mutual friend counting

### Algorithm Steps

1. Build adjacency sets from friendship pairs
2. Identify non-friends of `K`
3. For each candidate user:
   - Count mutual friends with `K`
   - Record total friend count
4. Split into:
   - Candidates with mutual friends
   - Candidates without mutual friends
5. Sort each group according to rules
6. Merge into final list until `L` users are selected
7. Pad with `0` if needed

---

## Complexity Analysis

Let:

- `F = number of friends of K`
- `C = number of candidates`

| Operation | Complexity |
|--------|--------|
| Graph construction | O(M) |
| Candidate scanning | O(C) |
| Mutual friend counting | O(F) avg |
| Sorting | O(C log C) |

**Overall Time Complexity**

O(M + C·F + C log C)


**Space Complexity**



O(N + M)


---

## Edge Cases

- K has no friends
- All users are already friends
- Only strangers with zero mutual friends
- Multiple ties in ranking
- Candidate count less than L

---

## Output Format

A space-separated list of `L` user IDs, for example:



4 5


Unused slots are filled with `0`.

---
