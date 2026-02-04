function reverseString(str) {
  return str.split("").reverse().join("");
}
// Example usage:
console.log(reverseString("hello")); // Output: "olleh"

// 2 -
function findMaxLoop(arr) {
  var max = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMinLoop(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
var numbers = [5, 9, 1, 3];
// Example usage:
console.log(findMaxLoop(numbers)); // Output: 9
console.log(findMinLoop(numbers)); // Output: 2

// 3 -
function factorial(n) {
  if (n < 0) return "Factorial is not defined for negative numbers";
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Example usage:
console.log(factorial(5)); // Output: 120
