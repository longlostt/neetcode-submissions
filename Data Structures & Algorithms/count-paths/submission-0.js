class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        let right = m - 1;
        let left = n - 1;
        function choose(x, y) {
            if (y < 0 || y > x) return 0;
            if (y === 0 || y === x) return 1;

            // Use symmetry: C(x, y) === C(x, x - y) to minimize loop iterations
            if (y > x / 2) {
                y = x - y;
            }

            let result = 1;
            for (let i = 1; i <= y; i++) {
                result = (result * (x - i + 1)) / i;
            }

            return Math.round(result); // Prevents minor floating-point inaccuracies
        }
        return choose(left+right, left);
    }
}
