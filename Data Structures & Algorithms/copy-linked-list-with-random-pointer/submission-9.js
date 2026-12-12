// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        const clone = new Map();
        clone.set(null, null);

        let cur = head;
        while (cur) {
            clone.set(cur, new Node(cur.val));
            cur = cur.next;
        }

        cur = head;
        while (cur) {
            clone.get(cur).next = clone.get(cur.next);
            clone.get(cur).random = clone.get(cur.random);
            cur = cur.next;
        }

        return clone.get(head);
    }
}
