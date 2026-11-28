class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        let adj = new Map();
        let indeg = new Map();

        for (let [a, b] of prerequisites) {
            if(!adj.has(b)) adj.set(b, []);
            if(!adj.has(a)) adj.set(a, []);
            adj.get(b).push(a);
            indeg.set(a, (indeg.get(a) || 0) + 1);
        }

        let q = [];

        for(let i = 0; i < numCourses; i++){
            adj.set(i, adj.get(i) || [])
            if(!indeg.get(i) || indeg.get(i) == 0) q.push(i);
        }

        let ans = [];

        while(q.length > 0){
            let node = q.shift();
            let adjList = adj.get(node);
            ans.push(node);
            for(let course of adjList){
                indeg.set(course, indeg.get(course) - 1);
                if((indeg.get(course)) == 0){
                    // indeg.set(course, indeg.get(course) - 1); 
                    q.push(course);
                }
            }
        }

        return ans.length == numCourses;
    }
}
