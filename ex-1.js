// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here
let newScores = []
for (let i=0; i<scores.length; i++) {
    scores[i] = scores[i] - 10;
    newScores.push(scores[i]);
}

console.log(newScores);


