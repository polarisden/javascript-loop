// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here
minScore = Infinity

for (let each of scores) {
    if (each < minScore) {
        minScore = each
    }
}

console.log(minScore);