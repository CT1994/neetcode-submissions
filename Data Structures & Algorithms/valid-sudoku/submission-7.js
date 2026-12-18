class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const ROWS = Array.from({ length: 9 }, () => new Set());
        const COLS = Array.from({ length: 9 }, () => new Set());
        const SQUARES = Array.from({ length: 9 }, () => new Set());

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === ".") continue;

                const square = Math.floor(r / 3) * 3 + Math.floor(c / 3);
                if (
                    ROWS[r].has(board[r][c]) ||
                    COLS[c].has(board[r][c]) ||
                    SQUARES[square].has(board[r][c])
                ) {
                    return false;
                }

                ROWS[r].add(board[r][c]);
                COLS[c].add(board[r][c]);
                SQUARES[square].add(board[r][c]);
            }
        }

        return true;
    }
}
