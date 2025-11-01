// An array of 5 inters object
const interns = [
  {
    name: "Ifeanyi",
    scores: [78, 85, 90, 88, 92],
  },
  {
    name: "Chinaza",
    scores: [65, 70, 72, 68, 74],
  },
  {
    name: "Emeka",
    scores: [80, 79, 82, 84, 81],
  },
  {
    name: "Miracle",
    scores: [90, 94, 89, 95, 93],
  },
  {
    name: "Ada",
    scores: [60, 64, 58, 63, 67],
  },
];

function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return (total / scores.length).toFixed(2);
}

interns.forEach((intern) => {
  const avg = calculateAverage(intern.scores);
  console.log(`intern: ${intern.name}, | Average Score: ${avg}`);
});
