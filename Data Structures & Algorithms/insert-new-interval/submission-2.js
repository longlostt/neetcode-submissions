class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        let l = 0;
        let r = intervals.length - 1;
        let newStart = newInterval[0];
        while (l <= r) {
            let mid = Math.floor((l + r) / 2);
            if (intervals[mid][0] < newStart) {
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }

        intervals.splice(l,0,newInterval);
        let res = [intervals[0]];

        for(let i = 1; i < intervals.length; i++){
            let current = intervals[i];
            let last = res[res.length-1];

            if(current[0] <= last[1]){
                let last = res.pop();
                let merged = [last[0], last[1] > current[1] ? last[1] : current[1]]
                res.push(merged);
            } else {
                res.push(current);
            }
        }

        return res;
    }
}
