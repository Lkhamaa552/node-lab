// Practice Challenge: Student Grade Calculator CLI
// run it: node grades.js
const fsp = require('fs/promises');
const path = require('path');

const INPUT = path.join(__dirname, 'students.json');
const OUTPUT = path.join(__dirname, 'grades.json');

function average(scores) {
  const sum = scores.reduce((total, n) => total + n, 0);
  return sum / scores.length;
}

function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

async function main() {
  // 1. read the JSON file
  const text = await fsp.readFile(INPUT, 'utf8');
  const students = JSON.parse(text);

  // 2 + 3. average and grade for each student
  const results = students.map((s) => {
    const avg = average(s.scores);
    return { name: s.name, scores: s.scores, average: Number(avg.toFixed(1)), grade: letterGrade(avg) };
  });

  // 4. write the results to grades.json
  await fsp.writeFile(OUTPUT, JSON.stringify(results, null, 2), 'utf8');

  // 5. print a table in the console
  console.log('\nStudent Grade Report');
  console.table(results.map((r) => ({ Name: r.name, Scores: r.scores.join(', '), Average: r.average, Grade: r.grade })));

  const classAvg = average(results.map((r) => r.average));
  console.log(`Class average: ${classAvg.toFixed(1)}`);
  console.log(`Saved ${results.length} results to grades.json\n`);
}

main().catch((err) => {
  if (err.code === 'ENOENT') console.error('students.json was not found next to grades.js');
  else console.error('Something went wrong:', err.message);
  process.exit(1);
});