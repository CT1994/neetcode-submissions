/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {
        let res = 0;
        const q = new Queue();
        q.push([root, -Infinity]);
        while (!q.isEmpty()) {
            let [node, maxValue] = q.pop();
            if (node.val >= maxValue) {
                res++;
                maxValue = node.val;
            }
            if (node.left) q.push([node.left, maxValue]);
            if (node.right) q.push([node.right, maxValue]);
        }
        return res;
    }
}
