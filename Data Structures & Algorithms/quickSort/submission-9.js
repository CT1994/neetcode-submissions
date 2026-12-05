/** Pair class to store key-value pairs */
// class Pair {
//   /**
//    * @param {number} key The key to be stored in the pair
//    * @param {string} value The value to be stored in the pair
//    */
//   constructor(key, value) {
//       this.key = key;
//       this.value = value;
//   }
// }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[]}
     */
    quickSort(pairs) {
        this.divide(pairs, 0, pairs.length - 1);
        return pairs;
    }

    divide(pairs, l, r) {
        if (r - l + 1 <= 1) {
            return;
        }

        let k = l;
        for (let i = k; i < r; i++) {
            if (pairs[i].key < pairs[r].key) {
                [pairs[k], pairs[i]] = [pairs[i], pairs[k]];
                k++;
            }
        }

        [pairs[k], pairs[r]] = [pairs[r], pairs[k]];

        this.divide(pairs, l, k - 1);
        this.divide(pairs, k + 1, r);
    }
}
