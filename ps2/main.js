function rearrangeFruits(arr) {
  var lastFour = arr.splice(-4, 4);
  arr.splice(0, 0, ...lastFour);
  return arr;
}

var fruits = [
  "Apple", "Banana", "Orange", "Mango", "Pineapple",
  "Grapes", "Strawberry", "Watermelon", "Peach", "Kiwi"
];

console.log(rearrangeFruits(fruits));
