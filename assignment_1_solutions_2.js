// ==========================================
// A. Part 1: Coding Questions
// ==========================================

// 1. Convert the string "123" to a number and add 7.
const num = Number("123") + 7;
console.log("Q1:", num); // 130

// 2. Check if the given variable is falsy and return "Invalid" if it is.
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return value;
}
console.log("Q2:", checkFalsy(0)); // "Invalid"

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue.
console.log("Q3:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i); // 1, 3, 5, 7, 9
}

// 4. Create an array of numbers and return only the even numbers using filter method.
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Q4:", evenNumbers); // [2, 4]

// 5. Use the spread operator to merge two arrays, then return the merged array.
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}
console.log("Q5:", mergeArrays([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).
function getDayOfWeek(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day";
  }
}
console.log("Q6:", getDayOfWeek(2)); // "Monday"

// 7. Create an array of strings and return their lengths using map method.
const strings = ["a", "ab", "abc"];
const lengths = strings.map((str) => str.length);
console.log("Q7:", lengths); // [1, 2, 3]

// 8. Write a function that checks if a number is divisible by 3 and 5.
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible by both";
}
console.log("Q8:", checkDivisible(15)); // "Divisible by both"

// 9. Write a function using arrow syntax to return the square of a number.
const square = (num) => num * num;
console.log("Q9:", square(5)); // 25

// 10. Write a function that destructures an object to extract values and returns a formatted string.
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
const person = { name: "John", age: 25 };
console.log("Q10:", formatPerson(person)); // 'John is 25 years old'

// 11. Write a function that accepts multiple parameters (two or more) and returns their sum.
function sumAll(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}
console.log("Q11:", sumAll(1, 2, 3, 4, 5)); // 15

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayedSuccess().then((msg) => console.log("Q12:", msg)); // "Success" (after 3 seconds)

// 13. Write a function to find the largest number in an array.
function findLargest(arr) {
  return Math.max(...arr);
}
console.log("Q13:", findLargest([1, 3, 7, 2, 4])); // 7

// 14. Write a function that takes an object and returns an array containing only its keys.
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log("Q14:", getObjectKeys({ name: "John", age: 30 })); // ["name", "age"]

// 15. Write a function that splits a string into an array of words based on spaces.
function splitWords(str) {
  return str.split(" ");
}
console.log("Q15:", splitWords("The quick brown fox")); // ["The", "quick", "brown", "fox"]


// ==========================================
// B. Part 2: Essay Questions
// ==========================================

/*
1. What is the difference between forEach and for...of? When would you use each?
- forEach: An Array method that executes a callback function for each element in an array. You cannot use 'break' or 'continue' to stop or skip iterations, and it does not wait for async/await sequentially. Use it when you want to perform a simple operation on every element without breaking early.
- for...of: A loop statement that works on any iterable object (Arrays, Strings, Maps, Sets, etc.). It supports 'break', 'continue', and 'return', and works seamlessly with async/await. Use it when you need control over the loop flow or when handling asynchronous operations sequentially.

2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
- Hoisting: JavaScript's default behavior of moving declarations (functions and variables) to the top of their scope before code execution. Functions declared with 'function' and variables with 'var' are hoisted ('var' is initialized with 'undefined').
- Temporal Dead Zone (TDZ): The time/space between the start of a scope and the line where a variable declared with 'let' or 'const' is initialized. Accessing the variable inside the TDZ throws a ReferenceError.
Example:
  console.log(a); // undefined (Hoisted)
  var a = 10;

  console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
  let b = 20;

3. What are the main differences between == and ===?
- == (Loose Equality): Compares two values for equality after converting both values to a common type (Type Coercion). Example: 5 == "5" -> true.
- === (Strict Equality): Compares both value and data type without performing any type conversion. Example: 5 === "5" -> false.

4. Explain how try-catch works and why it is important in async operations.
- How it works: Code that might throw an error is placed inside the 'try' block. If an error occurs, execution immediately stops and jumps to the 'catch(error)' block to handle it gracefully without crashing the entire program.
- Importance in async operations: When using async/await for API calls or database queries, operations can fail (e.g., network errors, server issues), resulting in a rejected Promise. Wrapping await calls in try-catch allows catching these rejections cleanly and showing proper feedback to the user.

5. What's the difference between type conversion and coercion? Provide examples of each.
- Type Conversion (Explicit): Manually converting a value from one data type to another by the developer using built-in functions like Number(), String(), or Boolean().
  Example: Number("42") -> 42.
- Type Coercion (Implicit): Automatic conversion of values from one data type to another performed by JavaScript during operations involving different types.
  Example: "5" + 2 -> "52" (number coerced to string), or "5" - 2 -> 3 (string coerced to number).
*/