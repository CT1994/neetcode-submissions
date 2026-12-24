class ListNode {
    constructor(val, next, prev) {
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

class MyCircularQueue {
    /**
     * @param {number} k
     */
    constructor(k) {
        this.capacity = k;
        this.size = 0;
        this.head = new ListNode(0);
        this.tail = new ListNode(0);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    /**
     * @param {number} value
     * @return {boolean}
     */
    enQueue(value) {
        if (this.size === this.capacity) {
            return false;
        }
        const node = new ListNode(value);
        const prev = this.tail.prev;
        const next = this.tail;
        node.prev = prev;
        node.next = next;
        prev.next = node;
        next.prev = node;
        this.size++;
        return true;
    }

    /**
     * @return {boolean}
     */
    deQueue() {
        if (this.size === 0) {
            return false;
        }
        const node = this.head.next;
        const next = node.next;
        const prev = node.prev;
        next.prev = prev;
        prev.next = next;
        this.size--;
        return true;
    }

    /**
     * @return {number}
     */
    Front() {
        if (this.size === 0) {
            return -1;
        }

        return this.head.next.val;
    }

    /**
     * @return {number}
     */
    Rear() {
        if (this.size === 0) {
            return -1;
        }

        return this.tail.prev.val;
    }

    /**
     * @return {boolean}
     */
    isEmpty() {
        return this.size === 0;
    }

    /**
     * @return {boolean}
     */
    isFull() {
        return this.capacity === this.size;
    }
}

/**
 * Your MyCircularQueue object will be instantiated and called as such:
 * var obj = new MyCircularQueue(k)
 * var param_1 = obj.enQueue(value)
 * var param_2 = obj.deQueue()
 * var param_3 = obj.Front()
 * var param_4 = obj.Rear()
 * var param_5 = obj.isEmpty()
 * var param_6 = obj.isFull()
 */
