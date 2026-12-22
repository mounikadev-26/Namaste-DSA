/*
 * Problem: Remove Duplicates from Sorted Array
 * LeetCode: 26
 * Difficulty: Easy
 * Topic: Arrays
 * Pattern: Two Pointers
 *
 * Problem Link:
 * https://leetcode.com/problems/remove-duplicates-from-sorted-array/
 *
 * Approach:
 * Use two pointers.
 * Pointer x tracks the position of the last unique element.
 * Pointer i traverses the array and identifies new unique elements.
 * When a new unique element is found, increment x and update nums[x].
 * This modifies the original array without using extra space.
 *
 * Example:
 * Input:  [1, 1, 2, 3, 3, 5]
 * Output: 4
 * Modified Array: [1, 2, 3, 5, _, _]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

var removeDuplicates = function (nums) {
  let x = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > nums[x]) {
      x++;
      nums[x] = nums[i];
    }
  }

  return x + 1;
};
