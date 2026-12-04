class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let res = 0;
        let l = 0;
        let r = 0;
        while (r < nums.length) {
            if (nums[r] === 1) {
                res = Math.max(res, r - l + 1);
                r++;
            } else {
                r++;
                l = r;
            }
        }
        return res;
    }
}
