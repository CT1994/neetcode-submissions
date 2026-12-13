class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {
        const res = Array(n.length).fill(-1);
        for (let i = 0; i <= n; i++) {
            let count = 0;
            let value = i;
            while (value) {
                if ((value & 1) === 1) count++;
                value = value >> 1;
            }
            res[i] = count;
        }
        return res;
    }
}
