const geometry = require("./geometry.js");

const testData = [
  {
    title: "one rectangle above another and just touching",
    rectangle1: { x: 10, y: 0, width: 50, height: 40 },
    rectangle2: { x: 10, y: 40, width: 50, height: 60 },
    expectedOutput: true
  },
  {
    title: "one rectangle is inside another from top",
    rectangle1: { x: 10, y: 10, width: 50, height: 40 },
    rectangle2: { x: 10, y: 40, width: 60, height: 60 },
    expectedOutput: true
  },
  {
    title: "one rectangle at bottom of another and just touching",
    rectangle1: { x: 10, y: 40, width: 50, height: 60 },
    rectangle2: { x: 10, y: 0, width: 30, height: 40 },
    expectedOutput: true
  },
  {
    title: "one rectangle is inside another from bottom",
    rectangle1: { x: 10, y: 40, width: 40, height: 60 },
    rectangle2: { x: 10, y: 10, width: 50, height: 40 },
    expectedOutput: true
  },
  {
    title: "one rectangle is on left side of another and just touching",
    rectangle1: { x: 10, y: 20, width: 50, height: 30 },
    rectangle2: { x: 60, y: 20, width: 40, height: 30 },
    expectedOutput: true
  },
  {
    title: "one rectangle is inside another from left side ",
    rectangle1: { x: 10, y: 20, width: 70, height: 50 },
    rectangle2: { x: 60, y: 20, width: 50, height: 50 },
    expectedOutput: true
  },
  {
    title: "rectangle touching left corner of another rectangle",
    rectangle1: { x: 60, y: 100, width: 100, height: 30 },
    rectangle2: { x: 10, y: 50, width: 50, height: 50 },
    expectedOutput: true
  },
  {
    title: "rectangle touching right corner of another rectangle",
    rectangle1: { x: 10, y: 50, width: 50, height: 50 },
    rectangle2: { x: 60, y: 0, width: 50, height: 50 },
    expectedOutput: true
  },
  {
    title: "rectangles not touching each other horizontally",
    rectangle1: { x: 10, y: 20, width: 50, height: 50 },
    rectangle2: { x: 200, y: 20, width: 50, height: 60 },
    expectedOutput: false
  },
  {
    title: "rectangles not touching each other vertically",
    rectangle1: { x: 10, y: 50, width: 50, height: 50 },
    rectangle2: { x: 20, y: 190, width: 90, height: 50 },
    expectedOutput: false
  }
];

for (const test of testData) {
  const output = geometry.checkCollisionRecs(test.rectangle1, test.rectangle2);
  if (test.expectedOutput !== output) {
    console.log(test.title, "❌");
  } else {
    console.log(test.title, "✅");
  }
}

// for (const test of testData) {
//   const output = geometry.checkCollisionRecs(test.rectangle1, test.rectangle2);
//   console.log(test.title);
//   console.log(`Expected: ${test.expectedOutput}`);
//   console.log(`Real: ${output}`);
//   console.log(`--------------------------------`);
// }