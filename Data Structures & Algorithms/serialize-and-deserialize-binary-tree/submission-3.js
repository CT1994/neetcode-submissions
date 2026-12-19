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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        const res = [];
        const dfs = (root) => {
            if (!root) {
                res.push("#");
                return;
            }

            res.push(root.val);
            dfs(root.left);
            dfs(root.right);
        };
        dfs(root);
        return res.join();
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        const arr = data.split(",");
        let i = 0;
        const dfs = () => {
            if (arr[i] === "#") {
                i++;
                return null;
            }

            const root = new TreeNode(parseInt(arr[i]));
            i++;
            root.left = dfs();
            root.right = dfs();
            return root;
        };
        return dfs();
    }
}
