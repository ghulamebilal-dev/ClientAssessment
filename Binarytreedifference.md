# Binary Tree Difference Check — Solution Documentation

## Problem Understanding

Two perfect binary trees are given in level-order array form:

- Tree A: Expected State  
- Tree B: Actual State

For every node at the same position in both trees:

- Compute  
  `Diff = |Expected − Actual|`
- If `Diff = 0`, ignore the node
- If `Diff > 0`, store the difference

After collecting all non-zero differences:

1. Group identical values and count frequency
2. Sort the values by:
   - Frequency (descending)
   - Value (descending)
3. Repeat each value according to its frequency
4. Concatenate results into a single string
5. If there are no differences, output `0`

The tree depth can be large, so the solution must avoid recursion and handle arrays directly.

---

## Solution Approach

The level-order arrays already match node positions, so we do not build a tree structure.

### Algorithm Steps

1. Read both arrays
2. Compare nodes index-by-index
3. Compute absolute difference
4. Ignore zero differences
5. Count occurrences using a hash map
6. Convert frequency table to a list
7. Sort by:
   - Frequency descending
   - Value descending
8. Repeat values according to frequency
9. Concatenate into final output

This method is iterative and safe for deep trees.

---

## Complexity Analysis

Let `N` be the number of nodes compared.

| Operation | Complexity |
|--------|--------|
| Single-pass comparison | O(N) |
| Frequency counting | O(N) |
| Sorting distinct diff values | O(k log k) |
| Output expansion | O(N) |

Where `k` = number of distinct differences.

**Overall Time Complexity**

O(N + k log k)


**Space Complexity**



O(k)


---

## Edge Cases

- Trees are identical → output `0`
- Only one node differs
- All differences identical
- Trees of unequal node count
- Large values and deep tree

---

## Output Format

The final result is a concatenated string, for example:



3336


Meaning:

- value `3` occurs 3 times
- value `6` occurs once

---