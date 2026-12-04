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
     * @return {boolean}
     */
    isValidBST(root) {
        if (!root) return true;
        const q = new Queue();
        q.push([root, -Infinity, Infinity]);
        while (!q.isEmpty()) {
            const [node, left, right] = q.pop();
            if (node.val <= left || node.val >= right) return false;

            if (node.left) q.push([node.left, left, node.val]);
            if (node.right) q.push([node.right, node.val, right]);
        }

        return true;
    }
}
