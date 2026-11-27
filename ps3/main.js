var students = [
  { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
  { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
  { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
  { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
  { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

console.log("1. All students:", students);
console.log("2. Student count:", students.length);

students.push({ id: 6, name: "Neha", age: 20, marks: 78, course: "JavaScript" });
console.log("3. After adding at the end:", students);

students.unshift({ id: 7, name: "Karan", age: 19, marks: 88, course: "Python" });
console.log("4. After adding at the beginning:", students);

var removedFirst = students.shift();
console.log("5. Removed first student:", removedFirst, "Remaining:", students);

var removedLast = students.pop();
console.log("6. Removed last student:", removedLast, "Remaining:", students);

var rahulIndex = students.findIndex((s) => s.name === "Rahul");
console.log("7. Index of Rahul:", rahulIndex);

console.log("8. Does Amit exist?", students.some((s) => s.name === "Amit"));

console.log("9. Student names:", students.map((s) => s.name));
console.log("10. Marks after adding 5:", students.map((s) => ({ ...s, marks: s.marks + 5 })));
console.log("11. Names in uppercase:", students.map((s) => s.name.toUpperCase()));

console.log("12. Scored above 80:", students.filter((s) => s.marks > 80));
console.log("13. Failed (below 50):", students.filter((s) => s.marks < 50));
console.log("14. Enrolled in JavaScript:", students.filter((s) => s.course === "JavaScript"));

console.log("15. First student above 90:", students.find((s) => s.marks > 90));
console.log("16. Student with ID 3:", students.find((s) => s.id === 3));

var totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
console.log("17. Total marks:", totalMarks);
console.log("18. Average marks:", totalMarks / students.length);
console.log("19. Highest marks:", students.reduce((max, s) => Math.max(max, s.marks), -Infinity));
console.log("20. Lowest marks:", students.reduce((min, s) => Math.min(min, s.marks), Infinity));

console.log("21. At least one student above 90?", students.some((s) => s.marks > 90));
console.log("22. Did all students pass (35 or more)?", students.every((s) => s.marks >= 35));

console.log("23. Marks ascending:", [...students].sort((a, b) => a.marks - b.marks));
console.log("24. Marks descending:", [...students].sort((a, b) => b.marks - a.marks));
console.log("25. Names alphabetically:", [...students].sort((a, b) => a.name.localeCompare(b.name)));

console.log("26. First three students:", students.slice(0, 3));

var midIdx = Math.floor(students.length / 2);
var removedMiddle = students.splice(midIdx, 1);
console.log("27. Removed from the middle:", removedMiddle, "Remaining:", students);

students.splice(1, 0, { id: 8, name: "Isha", age: 20, marks: 80, course: "Java" });
console.log("28. Inserted at the second position:", students);

var topper = students.reduce((best, s) => s.marks > best.marks ? s : best, students[0]);
console.log("29. Topper:", topper);

var averageAge = students.reduce((total, s) => total + s.age, 0) / students.length;
console.log("30. Average age:", averageAge);

var courseCounts = students.reduce((counts, s) => {
  counts[s.course] = (counts[s.course] || 0) + 1;
  return counts;
}, {});
console.log("31. Students in each course:", courseCounts);

var avgMarks = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
console.log("32. Names above average marks:", students.filter((s) => s.marks > avgMarks).map((s) => s.name));
console.log("33. Student names and courses:", students.map((s) => ({ name: s.name, course: s.course })));
console.log("34. Students in reverse order:", [...students].reverse());
console.log("35. Names separated by commas:", students.map((s) => s.name).join(", "));
console.log("36. Unique courses:", [...new Set(students.map((s) => s.course))]);
console.log("37. Names starting with R:", students.filter((s) => s.name.startsWith("R")));

var report = {
  totalStudents: students.length,
  passedStudents: students.filter((s) => s.marks >= 35).length,
  failedStudents: students.filter((s) => s.marks < 35).length,
  highestMarks: students.reduce((max, s) => Math.max(max, s.marks), -Infinity),
  lowestMarks: students.reduce((min, s) => Math.min(min, s.marks), Infinity),
  averageMarks: students.reduce((sum, s) => sum + s.marks, 0) / students.length,
  topperName: topper.name
};
console.log("38. Student report:", report);
