class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const res = [];
        const curSet = [];
        candidates.sort((a, b) => a - b);
        const dfs = (i, sum) => {
            if (sum === target) {
                res.push([...curSet]);
                return;
            }

            if (i === candidates.length || sum > target) {
                return;
            }

            curSet.push(candidates[i]);
            dfs(i + 1, sum + candidates[i]);
            curSet.pop();
            while (i + 1 < candidates.length && candidates[i] === candidates[i + 1]) {
                i++;
            }
            dfs(i + 1, sum);
        };
        dfs(0, 0);
        return res;
    }
}
