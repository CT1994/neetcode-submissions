class UnionFind {
    constructor(n) {
        this.par = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(0);
        this.components = n;
    }

    find(x) {
        if (this.par[x] === x) return x;
        return (this.par[x] = this.find(this.par[x]));
    }

    union(x, y) {
        const p1 = this.find(x);
        const p2 = this.find(y);

        if (p1 === p2) {
            return false;
        }

        if (this.rank[p1] > this.rank[p2]) {
            this.par[p2] = p1;
        } else if (this.rank[p1] < this.rank[p2]) {
            this.par[p1] = p2;
        } else {
            this.par[p2] = p1;
            this.rank[p1]++;
        }
        this.components--;
        return true;
    }
}

class Solution {
    /**
     * @param {number}
     * @param {Array<Array<number>>}
     * @returns {number}
     */
    minimumSpanningTree(n, edges) {
        const uf = new UnionFind(n);
        const minHeap = new MinPriorityQueue((val) => val[0]);
        for (const [n1, n2, w] of edges) {
            minHeap.push([w, n1, n2])
        }

        let mst = 0
        while (uf.components > 1 && !minHeap.isEmpty()) {
            const [w, n1, n2] = minHeap.pop();
            if (uf.union(n1, n2)) {
                mst += w;                
            }
        }

        return uf.components === 1 ? mst : -1;
    }
}
