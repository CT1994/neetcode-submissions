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
     * @return {number[]}
     */
    postorderTraversal(root) {
        const res = [];
        const stack = [root];
        const visited = [false];
        while (stack.length) {
            const node = stack.pop();
            const visit = visited.pop();
            if (visit) {
                res.push(node.val);
            } else if (node) {
                stack.push(node);
                visited.push(true);
                stack.push(node.right);
                visited.push(false);
                stack.push(node.left);
                visited.push(false);
            }
        }
        return res;
    }
}
