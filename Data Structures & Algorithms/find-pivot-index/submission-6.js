class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums) {
        let total = 0;
        for (const n of nums) {
            total += n;
        }

        let prefix = 0;
        for (let i = 0; i < nums.length; i++) {
            const rightSum = total - prefix - nums[i];
            if (prefix === rightSum) return i;
            prefix += nums[i];
        }

        return -1;
    }
}
