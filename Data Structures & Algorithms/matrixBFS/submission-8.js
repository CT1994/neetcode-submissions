class Solution {
    /**
     * @param {number[][]}
     * @returns {number}
     */
    shortestPath(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;
        if (grid[0][0] === 1 || grid[ROWS - 1][COLS - 1] === 1) {
            return -1;
        }

        let shortestPath = 0;
        const q = new Queue();
        q.push([0, 0]);
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];
        const visit = new Set();
        while (!q.isEmpty()) {
            const length = q.size();
            for (let i = 0; i < length; i++) {
                const [cr, cc] = q.pop();
                if (cr === ROWS - 1 && cc === COLS - 1) {
                    return shortestPath;
                }

                for (const [dr, dc] of directions) {
                    const r = cr + dr;
                    const c = cc + dc;
                    const key = r * COLS + c;
                    if (
                        r < 0 ||
                        c < 0 ||
                        r === ROWS ||
                        c === COLS ||
                        grid[r][c] === 1 ||
                        visit.has(key)
                    ) {
                        continue;
                    }
                    visit.add(key);
                    q.push([r, c]);
                }
            }
            shortestPath++;
        }

        return -1;
    }
}
