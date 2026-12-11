class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        const res = [];
        if (digits.length === 0) return res;
        const digitToChars = {
            2: "abc",
            3: "def",
            4: "ghi",
            5: "jkl",
            6: "mno",
            7: "pqrs",
            8: "tuv",
            9: "wxyz",
        };
        const dfs = (i, cur) => {
            if (i === digits.length) {
                res.push(cur);
                return;
            }

            for (const c of digitToChars[digits[i]]) {
                dfs(i + 1, cur + c);
            }
        };
        dfs(0, "");
        return res;
    }
}
