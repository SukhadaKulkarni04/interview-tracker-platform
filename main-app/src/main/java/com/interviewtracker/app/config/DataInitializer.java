package com.interviewtracker.app.config;

import com.interviewtracker.app.entity.DsaProblem;
import com.interviewtracker.app.entity.DsaProblem.Difficulty;
import com.interviewtracker.app.repository.DsaProblemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements ApplicationRunner {

    private final DsaProblemRepository dsaProblemRepository;

    @Override
    public void run(ApplicationArguments args) {
        if (dsaProblemRepository.count() > 0) {
            log.info("DSA problems already seeded.");
            return;
        }
        log.info("Seeding DSA problems...");
        dsaProblemRepository.saveAll(problems());
        log.info("Seeded {} DSA problems.", dsaProblemRepository.count());
    }

    private List<DsaProblem> problems() {
        return List.of(
            p("Contains Duplicate", "Arrays & Hashing", Difficulty.EASY, "https://leetcode.com/problems/contains-duplicate/"),
            p("Valid Anagram", "Arrays & Hashing", Difficulty.EASY, "https://leetcode.com/problems/valid-anagram/"),
            p("Two Sum", "Arrays & Hashing", Difficulty.EASY, "https://leetcode.com/problems/two-sum/"),
            p("Group Anagrams", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/group-anagrams/"),
            p("Top K Frequent Elements", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/top-k-frequent-elements/"),
            p("Product of Array Except Self", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/product-of-array-except-self/"),
            p("Valid Sudoku", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/valid-sudoku/"),
            p("Encode and Decode Strings", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/encode-and-decode-strings/"),
            p("Longest Consecutive Sequence", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/longest-consecutive-sequence/"),
            p("Sort Colors", "Arrays & Hashing", Difficulty.MEDIUM, "https://leetcode.com/problems/sort-colors/"),

            p("Valid Palindrome", "Two Pointers", Difficulty.EASY, "https://leetcode.com/problems/valid-palindrome/"),
            p("Two Sum II", "Two Pointers", Difficulty.MEDIUM, "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"),
            p("3Sum", "Two Pointers", Difficulty.MEDIUM, "https://leetcode.com/problems/3sum/"),
            p("Container With Most Water", "Two Pointers", Difficulty.MEDIUM, "https://leetcode.com/problems/container-with-most-water/"),
            p("Trapping Rain Water", "Two Pointers", Difficulty.HARD, "https://leetcode.com/problems/trapping-rain-water/"),

            p("Best Time to Buy and Sell Stock", "Sliding Window", Difficulty.EASY, "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"),
            p("Longest Substring Without Repeating Characters", "Sliding Window", Difficulty.MEDIUM, "https://leetcode.com/problems/longest-substring-without-repeating-characters/"),
            p("Longest Repeating Character Replacement", "Sliding Window", Difficulty.MEDIUM, "https://leetcode.com/problems/longest-repeating-character-replacement/"),
            p("Permutation in String", "Sliding Window", Difficulty.MEDIUM, "https://leetcode.com/problems/permutation-in-string/"),
            p("Minimum Window Substring", "Sliding Window", Difficulty.HARD, "https://leetcode.com/problems/minimum-window-substring/"),
            p("Sliding Window Maximum", "Sliding Window", Difficulty.HARD, "https://leetcode.com/problems/sliding-window-maximum/"),

            p("Valid Parentheses", "Stack", Difficulty.EASY, "https://leetcode.com/problems/valid-parentheses/"),
            p("Min Stack", "Stack", Difficulty.MEDIUM, "https://leetcode.com/problems/min-stack/"),
            p("Evaluate Reverse Polish Notation", "Stack", Difficulty.MEDIUM, "https://leetcode.com/problems/evaluate-reverse-polish-notation/"),
            p("Generate Parentheses", "Stack", Difficulty.MEDIUM, "https://leetcode.com/problems/generate-parentheses/"),
            p("Daily Temperatures", "Stack", Difficulty.MEDIUM, "https://leetcode.com/problems/daily-temperatures/"),

            p("Binary Search", "Binary Search", Difficulty.EASY, "https://leetcode.com/problems/binary-search/"),
            p("Search a 2D Matrix", "Binary Search", Difficulty.MEDIUM, "https://leetcode.com/problems/search-a-2d-matrix/"),
            p("Koko Eating Bananas", "Binary Search", Difficulty.MEDIUM, "https://leetcode.com/problems/koko-eating-bananas/"),
            p("Find Minimum in Rotated Sorted Array", "Binary Search", Difficulty.MEDIUM, "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"),
            p("Search in Rotated Sorted Array", "Binary Search", Difficulty.MEDIUM, "https://leetcode.com/problems/search-in-rotated-sorted-array/"),

            p("Reverse Linked List", "Linked List", Difficulty.EASY, "https://leetcode.com/problems/reverse-linked-list/"),
            p("Merge Two Sorted Lists", "Linked List", Difficulty.EASY, "https://leetcode.com/problems/merge-two-sorted-lists/"),
            p("Linked List Cycle", "Linked List", Difficulty.EASY, "https://leetcode.com/problems/linked-list-cycle/"),
            p("Reorder List", "Linked List", Difficulty.MEDIUM, "https://leetcode.com/problems/reorder-list/"),
            p("Remove Nth Node From End of List", "Linked List", Difficulty.MEDIUM, "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"),
            p("LRU Cache", "Linked List", Difficulty.MEDIUM, "https://leetcode.com/problems/lru-cache/"),

            p("Invert Binary Tree", "Trees", Difficulty.EASY, "https://leetcode.com/problems/invert-binary-tree/"),
            p("Maximum Depth of Binary Tree", "Trees", Difficulty.EASY, "https://leetcode.com/problems/maximum-depth-of-binary-tree/"),
            p("Diameter of Binary Tree", "Trees", Difficulty.EASY, "https://leetcode.com/problems/diameter-of-binary-tree/"),
            p("Balanced Binary Tree", "Trees", Difficulty.EASY, "https://leetcode.com/problems/balanced-binary-tree/"),
            p("Binary Tree Level Order Traversal", "Trees", Difficulty.MEDIUM, "https://leetcode.com/problems/binary-tree-level-order-traversal/"),
            p("Lowest Common Ancestor of BST", "Trees", Difficulty.MEDIUM, "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"),

            p("Climbing Stairs", "Dynamic Programming", Difficulty.EASY, "https://leetcode.com/problems/climbing-stairs/"),
            p("Min Cost Climbing Stairs", "Dynamic Programming", Difficulty.EASY, "https://leetcode.com/problems/min-cost-climbing-stairs/"),
            p("House Robber", "Dynamic Programming", Difficulty.MEDIUM, "https://leetcode.com/problems/house-robber/"),
            p("House Robber II", "Dynamic Programming", Difficulty.MEDIUM, "https://leetcode.com/problems/house-robber-ii/"),
            p("Longest Palindromic Substring", "Dynamic Programming", Difficulty.MEDIUM, "https://leetcode.com/problems/longest-palindromic-substring/"),
            p("Coin Change", "Dynamic Programming", Difficulty.MEDIUM, "https://leetcode.com/problems/coin-change/"),
            p("Word Break", "Dynamic Programming", Difficulty.MEDIUM, "https://leetcode.com/problems/word-break/"),

            p("Number of Islands", "Graphs", Difficulty.MEDIUM, "https://leetcode.com/problems/number-of-islands/"),
            p("Clone Graph", "Graphs", Difficulty.MEDIUM, "https://leetcode.com/problems/clone-graph/"),
            p("Pacific Atlantic Water Flow", "Graphs", Difficulty.MEDIUM, "https://leetcode.com/problems/pacific-atlantic-water-flow/"),
            p("Course Schedule", "Graphs", Difficulty.MEDIUM, "https://leetcode.com/problems/course-schedule/"),
            p("Course Schedule II", "Graphs", Difficulty.MEDIUM, "https://leetcode.com/problems/course-schedule-ii/")
        );
    }

    private DsaProblem p(String title, String topic, Difficulty difficulty, String url) {
        DsaProblem prob = new DsaProblem();
        prob.setTitle(title);
        prob.setTopic(topic);
        prob.setDifficulty(difficulty);
        prob.setLeetcodeUrl(url);
        return prob;
    }
}
