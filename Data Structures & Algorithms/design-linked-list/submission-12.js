class ListNode {
    constructor(val) {
        this.val = val;
        this.prev = null;
        this.next = null;
    }
}

class MyLinkedList {
    constructor() {
        this.head = new ListNode();
        this.tail = new ListNode();
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        console.log(this.head);
        let cur = this.head.next;
        while (cur && index) {
            index--;
            cur = cur.next;
        }

        if (index === 0 && cur && cur.next) {
            return cur.val;
        }

        return -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtHead(val) {
        const node = new ListNode(val);
        const next = this.head.next;
        const prev = this.head;
        node.next = next;
        node.prev = prev;
        next.prev = node;
        prev.next = node;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtTail(val) {
        const node = new ListNode(val);
        const next = this.tail;
        const prev = this.tail.prev;
        node.next = next;
        node.prev = prev;
        next.prev = node;
        prev.next = node;
    }

    /**
     * @param {number} index
     * @param {number} val
     * @return {void}
     */
    addAtIndex(index, val) {
        let cur = this.head;

        while (cur && index) {
            index--;
            cur = cur.next;
        }

        if (index === 0 && cur && cur.next) {
            const node = new ListNode(val);
            const next = cur.next;
            const prev = cur;
            node.next = next;
            node.prev = prev;
            next.prev = node;
            prev.next = node;
        }
    }

    /**
     * @param {number} index
     * @return {void}
     */
    deleteAtIndex(index) {
        let cur = this.head.next;

        while (cur && index) {
            index--;
            cur = cur.next;
        }

        if (index === 0 && cur && cur.next) {
            const prev = cur.prev;
            const next = cur.next;
            prev.next = next;
            next.prev = prev;
        }
    }
}
