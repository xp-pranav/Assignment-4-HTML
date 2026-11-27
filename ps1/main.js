function greet() {
  console.log("Hello Students");
}
greet();

function welcome() {
  console.log("Welcome to JavaScript");
}
welcome();
welcome();
welcome();

function greetStudent(name) {
  console.log("Welcome " + name);
}
greetStudent("Rahul");
greetStudent("Priya");

function studentDetails(name, age) {
  console.log("Student Name: " + name);
  console.log("Student Age: " + age);
}
studentDetails("Rahul", 20);

function getNumber() {
  return 100;
}
var number = getNumber();
console.log(number);

function addNumbers(a, b) {
  return a + b;
}
var sum = addNumbers(10, 20);
console.log(sum);

function multiplyNumbers(a, b) {
  return a * b;
}
console.log(multiplyNumbers(5, 4));

function getStudentName(name) {
  return name;
}
var studentName = getStudentName("Amit");
console.log(studentName);

function showMessage() {
  console.log("Hello JavaScript");
}
function getMessage() {
  return "Hello JavaScript";
}
var result1 = showMessage();
var result2 = getMessage();
console.log(result1);
console.log(result2);

function checkAge(age) {
  if (age >= 18) {
    return "Eligible to Vote";
  } else {
    return "Not Eligible to Vote";
  }
}
console.log(checkAge(20));
console.log(checkAge(15));

var greetWithArrow = () => {
  console.log("Hello Students");
};
greetWithArrow();

var subtract = (a, b) => {
  return a - b;
};
console.log(subtract(20, 10));
