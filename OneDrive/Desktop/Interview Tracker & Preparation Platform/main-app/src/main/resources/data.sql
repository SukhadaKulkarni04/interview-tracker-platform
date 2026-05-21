-- Seed 50+ DSA problems from Neetcode 150
-- Only insert if table is empty to avoid duplicates on restart

INSERT INTO dsa_problems (title, topic, difficulty, leetcode_url)
SELECT * FROM (VALUES
  -- Arrays & Hashing (10 problems)
  ('Contains Duplicate', 'Arrays & Hashing', 'EASY', 'https://leetcode.com/problems/contains-duplicate/'),
  ('Valid Anagram', 'Arrays & Hashing', 'EASY', 'https://leetcode.com/problems/valid-anagram/'),
  ('Two Sum', 'Arrays & Hashing', 'EASY', 'https://leetcode.com/problems/two-sum/'),
  ('Group Anagrams', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/group-anagrams/'),
  ('Top K Frequent Elements', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/top-k-frequent-elements/'),
  ('Product of Array Except Self', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/product-of-array-except-self/'),
  ('Valid Sudoku', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/valid-sudoku/'),
  ('Encode and Decode Strings', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/encode-and-decode-strings/'),
  ('Longest Consecutive Sequence', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/longest-consecutive-sequence/'),
  ('Sort Colors', 'Arrays & Hashing', 'MEDIUM', 'https://leetcode.com/problems/sort-colors/'),

  -- Two Pointers (5 problems)
  ('Valid Palindrome', 'Two Pointers', 'EASY', 'https://leetcode.com/problems/valid-palindrome/'),
  ('Two Sum II', 'Two Pointers', 'MEDIUM', 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/'),
  ('3Sum', 'Two Pointers', 'MEDIUM', 'https://leetcode.com/problems/3sum/'),
  ('Container With Most Water', 'Two Pointers', 'MEDIUM', 'https://leetcode.com/problems/container-with-most-water/'),
  ('Trapping Rain Water', 'Two Pointers', 'HARD', 'https://leetcode.com/problems/trapping-rain-water/'),

  -- Sliding Window (6 problems)
  ('Best Time to Buy and Sell Stock', 'Sliding Window', 'EASY', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'),
  ('Longest Substring Without Repeating Characters', 'Sliding Window', 'MEDIUM', 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'),
  ('Longest Repeating Character Replacement', 'Sliding Window', 'MEDIUM', 'https://leetcode.com/problems/longest-repeating-character-replacement/'),
  ('Permutation in String', 'Sliding Window', 'MEDIUM', 'https://leetcode.com/problems/permutation-in-string/'),
  ('Minimum Window Substring', 'Sliding Window', 'HARD', 'https://leetcode.com/problems/minimum-window-substring/'),
  ('Sliding Window Maximum', 'Sliding Window', 'HARD', 'https://leetcode.com/problems/sliding-window-maximum/'),

  -- Stack (5 problems)
  ('Valid Parentheses', 'Stack', 'EASY', 'https://leetcode.com/problems/valid-parentheses/'),
  ('Min Stack', 'Stack', 'MEDIUM', 'https://leetcode.com/problems/min-stack/'),
  ('Evaluate Reverse Polish Notation', 'Stack', 'MEDIUM', 'https://leetcode.com/problems/evaluate-reverse-polish-notation/'),
  ('Generate Parentheses', 'Stack', 'MEDIUM', 'https://leetcode.com/problems/generate-parentheses/'),
  ('Daily Temperatures', 'Stack', 'MEDIUM', 'https://leetcode.com/problems/daily-temperatures/'),

  -- Binary Search (5 problems)
  ('Binary Search', 'Binary Search', 'EASY', 'https://leetcode.com/problems/binary-search/'),
  ('Search a 2D Matrix', 'Binary Search', 'MEDIUM', 'https://leetcode.com/problems/search-a-2d-matrix/'),
  ('Koko Eating Bananas', 'Binary Search', 'MEDIUM', 'https://leetcode.com/problems/koko-eating-bananas/'),
  ('Find Minimum in Rotated Sorted Array', 'Binary Search', 'MEDIUM', 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/'),
  ('Search in Rotated Sorted Array', 'Binary Search', 'MEDIUM', 'https://leetcode.com/problems/search-in-rotated-sorted-array/'),

  -- Linked List (6 problems)
  ('Reverse Linked List', 'Linked List', 'EASY', 'https://leetcode.com/problems/reverse-linked-list/'),
  ('Merge Two Sorted Lists', 'Linked List', 'EASY', 'https://leetcode.com/problems/merge-two-sorted-lists/'),
  ('Reorder List', 'Linked List', 'MEDIUM', 'https://leetcode.com/problems/reorder-list/'),
  ('Remove Nth Node From End of List', 'Linked List', 'MEDIUM', 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/'),
  ('Linked List Cycle', 'Linked List', 'EASY', 'https://leetcode.com/problems/linked-list-cycle/'),
  ('LRU Cache', 'Linked List', 'MEDIUM', 'https://leetcode.com/problems/lru-cache/'),

  -- Trees (6 problems)
  ('Invert Binary Tree', 'Trees', 'EASY', 'https://leetcode.com/problems/invert-binary-tree/'),
  ('Maximum Depth of Binary Tree', 'Trees', 'EASY', 'https://leetcode.com/problems/maximum-depth-of-binary-tree/'),
  ('Diameter of Binary Tree', 'Trees', 'EASY', 'https://leetcode.com/problems/diameter-of-binary-tree/'),
  ('Balanced Binary Tree', 'Trees', 'EASY', 'https://leetcode.com/problems/balanced-binary-tree/'),
  ('Binary Tree Level Order Traversal', 'Trees', 'MEDIUM', 'https://leetcode.com/problems/binary-tree-level-order-traversal/'),
  ('Lowest Common Ancestor of BST', 'Trees', 'MEDIUM', 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/'),

  -- Dynamic Programming (7 problems)
  ('Climbing Stairs', 'Dynamic Programming', 'EASY', 'https://leetcode.com/problems/climbing-stairs/'),
  ('Min Cost Climbing Stairs', 'Dynamic Programming', 'EASY', 'https://leetcode.com/problems/min-cost-climbing-stairs/'),
  ('House Robber', 'Dynamic Programming', 'MEDIUM', 'https://leetcode.com/problems/house-robber/'),
  ('House Robber II', 'Dynamic Programming', 'MEDIUM', 'https://leetcode.com/problems/house-robber-ii/'),
  ('Longest Palindromic Substring', 'Dynamic Programming', 'MEDIUM', 'https://leetcode.com/problems/longest-palindromic-substring/'),
  ('Coin Change', 'Dynamic Programming', 'MEDIUM', 'https://leetcode.com/problems/coin-change/'),
  ('Word Break', 'Dynamic Programming', 'MEDIUM', 'https://leetcode.com/problems/word-break/'),

  -- Graphs (5 problems)
  ('Number of Islands', 'Graphs', 'MEDIUM', 'https://leetcode.com/problems/number-of-islands/'),
  ('Clone Graph', 'Graphs', 'MEDIUM', 'https://leetcode.com/problems/clone-graph/'),
  ('Pacific Atlantic Water Flow', 'Graphs', 'MEDIUM', 'https://leetcode.com/problems/pacific-atlantic-water-flow/'),
  ('Course Schedule', 'Graphs', 'MEDIUM', 'https://leetcode.com/problems/course-schedule/'),
  ('Course Schedule II', 'Graphs', 'MEDIUM', 'https://leetcode.com/problems/course-schedule-ii/')

) AS new_problems(title, topic, difficulty, leetcode_url)
WHERE NOT EXISTS (SELECT 1 FROM dsa_problems LIMIT 1);
