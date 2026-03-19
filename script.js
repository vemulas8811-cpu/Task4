// Task 1
// Create a function to print "Hello World"
function task1() {
  console.log("Hello World");
}
task1();

// Task 2
// Create a function that takes a name and prints: Welcome <name>
function task2(name) {
  console.log("Welcome " + name);
}
task2("venkata suresh");

// Task 3
// Create a function to add two numbers and return the result
function task3(a, b) {
  return a + b;
}
console.log(task3(10, 20));

// Task 4
// Create a function to check whether a number is even or odd
function task4(num) {
  if (num % 2 === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}
task4(5);

// Task 5
// Create a function to find the square of a number
function task5(num) {
  return num * num;
}
console.log(task5(4));

// Task 6
// Create a function to return the largest of three numbers
function task6(a, b, c) {
  if (a > b && a > c) {
    return a;
  } else if (b > c) {
    return b;
  } else {
    return c;
  }
}
console.log(task6(10, 25, 15));

// Task 7
// Create a function with a default parameter (age = 18)
function task7(age = 18) {
  console.log("Age is " + age);
}
task7();

// Task 8
// Create a function that returns full name (first name + last name)
function task8(first, last) {
  return first + " " + last;
}
console.log(task8("venkata", "suresh"));

// Task 9
// Create a function that returns the multiplication of three numbers
function task9(a, b, c) {
  return a * b * c;
}
console.log(task9(2, 3, 4));

// Task 10
// Write a function to demonstrate the difference between var, let, const
function task10() {
  var a = 10;
  let b = 20;
  const c = 30;
  console.log(a, b, c);
}
task10();

// Task 11
// Create a nested function (function inside another function)
function task11() {
  function inner() {
    console.log("Inner function");
  }
  inner();
}
task11();

// Task 12
// Create a global variable and access it inside a function
let globalVar = " global Variable";
function task12() {
  console.log(globalVar);
}
task12();

// Task 13
// Try accessing a block-scoped variable outside the block and observe the result
{
  let x = 100;
}
//console.log(x);

// Task 14
// Demonstrate hoisting behavior using var and let

console.log(a1);
var a1 = 10;
//console.log(b1);
let b1 = 20;

// Task 15
// Convert a normal function into an anonymous function
let task15 = function () {
  console.log("Anonymous Function");
};
task15();

// Task 16
// Convert a normal function into an arrow function
let task16 = () => {
  console.log("Arrow Function");
};
task16();

// Task 17
// Create an arrow function with single-line return
let task17 = (a, b) => a + b;
console.log(task17(5, 5));

// Task 18
// Create a function expression and call it
let task18 = function () {
  console.log("Function Expression");
};
task18();

// Task 19
// Compare normal function vs arrow function using this
let obj = {
  name: "venkata suresh",
  normal: function () {
    console.log(this.name);
  },
  arrow: () => {
    console.log(this.name);
  },
};
obj.normal();
obj.arrow();

// Task 20
// Create an IIFE to print: Executed immediately
(function () {
  console.log("Executed immediately");
})();

// Task 21
// Create a function that accepts another function as an argument and executes it
function task21(callback) {
  callback();
}
task21(function () {
  console.log("Callback executed");
});

// Task 22
// Build a calculator using callback functions (add, sub, mul)

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function calc(a, b, cb) {
  console.log(cb(a, b));
}

calc(10, 5, add);
calc(10, 5, sub);
calc(10, 5, mul);

// Task 23
// Pass a function as an argument and print a custom message
function task23(cb) {
  console.log("Before callback");
  cb();
}
task23(function () {
  console.log("Inside callback");
});

// Task 24
// Create a function that delays execution using a callback
setTimeout(function () {
  console.log("Delay message");
}, 2000);

// Task 25
// Create a custom map function using callback
function task25(arr, cb) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    result[i] = cb(arr[i]); 
  }

  return result;
}

console.log(
  task25([1, 2, 3], function (x) {
    return x * 2;
  }),
);

// Task 26
// Convert add(a, b, c) into currying format add(a)(b)(c)
function task26(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
console.log(task26(1)(2)(3));

// Task 27
// Create a multiply function using currying
function task27(a) {
  return function (b) {
    return a * b;
  };
}
console.log(task27(5)(4));

// Task 28
// Create a greeting function using currying
function greet(a) {
  return function (b) {
    return function (c) {
      console.log(a + " " + b + " " + c);
    };
  };
}
greet("Hello")("Venkata Suresh")("Good Morning");

// Task 29
// Create a generator function that yields 3 messages
function* task29() {
  yield "Hello";
  yield "World";
  yield "Generator";
}

// Task 30
// Iterate a generator using for...of
for (let val of task29()) {
  console.log(val);
}

// Task 31
// Create an infinite generator that produces numbers (1, 2, 3...)
function* task31() {
  let i = 1;
  while (true) {
    yield i++;
  }
}

// Task 32
// Merge two arrays using spread operator
let arr1 = [1, 2];
let arr2 = [3, 4];
console.log([...arr1, ...arr2]);

// Task 33
// Clone an object and modify one property
let obj1 = { name: " venkata suresh", age: 23 };
let obj2 = { ...obj1, age: 25 };
console.log(obj2);

// Task 34
// Merge multiple arrays and add extra values using spread
let a2 = [1, 2];
let a3 = [3, 4];
console.log([...a2, ...a3, 5, 6]);

// Task 35
// Create a function that accepts unlimited arguments and returns the sum
function task35(...nums) {
  let sum = 0;
  for (let n of nums) {
    sum += n;
  }
  return sum;
}
console.log(task35(1, 2, 3, 4));

// Task 36
// Store extra arguments using rest operator and print them
function task36(...args) {
  console.log(args);
}
task36(10, 20, 30);

// Task 37
// Create a function to find the maximum value using rest operator
function task37(...nums) {
  return Math.max(...nums);
}
console.log(task37(10, 50, 20));

// Task 38
// Create a switch case to print day name (1–7)
let day = 2;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid");
}

// Task 39
// Create a calculator using switch case (+, -, *, /)
let op = "+";
let x = 10,
  y = 5;
switch (op) {
  case "+":
    console.log(x + y);
    break;
  case "-":
    console.log(x - y);
    break;
  case "*":
    console.log(x * y);
    break;
  case "/":
    console.log(x / y);
    break;
  default:
    console.log("Invalid operator");
}
// Task 40
// Create a grade system using switch or conditions
let marks = 80;
switch (true) {
  case marks >= 90:
    console.log("A");
    break;
  case marks >= 75:
    console.log("B");
    break;
  case marks >= 50:
    console.log("C");
    break;
  default:
    console.log("Fail");
}
