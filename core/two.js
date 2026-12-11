//SECTION 1 -- fundamentals of programming


//Programming is the process of writing instructions that tell a computer what to do.

//Alogorithm is a step by step procedure for solving a problem

//Operators

//Operators are used to perform operations on values or variables

//1. Arithmetic || +,-,*,/, %, **
//2. Assignment || =, +=, -=, *=, /=, %=, **=
//3. Comparison || ==, ===, !=, !==,>, <
//4. Logical || &&,||, !

{
  let a = 10;
  let b = 5;
  console.log(a + b);
  console.log(a > b);
  console.log(a === b);
}

//Expression

//An expression is a piece of code that produces or evaluates to a value

//Input

//Input means receiving data from the user or another source

//Output

//Output means displaying or presenting information

//Comments

//Comments are used to explain code. JavaScript ignores comments when executing a program.

//. Syntax and semantics

//Syntax: The rules and structure for writing valid code.

//Semantics: The meaning or behavior of the code.

//SECTION 2 -- Fundamentals and Data Types

//1. variables

//variables are named containers used to store data

//let, const, var

//2. Data Types

//Primitive Data Types -- 7
/*
1. string
2. number
3. boolean
4. undefined
5. null
6. bigInt
7. Symbol 
*/

//Non-primitive data types -- 3
/*
1. Objects
2. Arrays
3. Functions
*/

//4. Dynamic Typing in JavaScript

//JavaScript is a dynamically typed language.

//This means you don't have to explicitly declare the data type of a variable. It's type is determined by the value assigned to it and can change when reassigned.

//5. Type Conversion and Type Coercion

//These are important concepts in JavaScript.

//A. Type Conversion
//Type conversion means explicitly converting one data type into another.

//B. Type Coercion
//Type coercion happens when JavaScript automatically converts a value from one type to another during an operation.

//SECTION 3 -- CONTROL FLOW AND CONDITIONAL STATEMENTS

//if statement
{
  let age = 23;

  if (age >= 18) {
    console.log("Your are eligible");
  }
}

//if...else statement
{
  let age = 16;

  if (age >= 18) {
    console.log("You can vote");
  } else {
    console.log("You cannot vote");
  }
}

//else if statement
{
  let marks = 85;

  if (marks >= 90) {
    console.log("Grade A");
  } else if (marks >= 75) {
    console.log("Grade B");
  } else if (marks >= 50) {
    console.log("Grade C");
  } else {
    console.log("Fail");
  }
}

//nested if elements
{
  let age = 23;
  let hasID = false;

  if (age >= 18) {
    if (hasID) {
      console.log("Entry allowed");
    } else {
      console.log("ID required");
    }
  } else {
    console.log("Not allowed");
  }
}

//switch statement

let day = 2;
switch (day) {
  case 1:
    console.log("Mon");
    break;
  case 2:
    console.log("Tue");
    break;
  case 3:
    console.log("Wed");
    break;
  case 4:
    console.log("Thu");
    break;
  case 5:
    console.log("Fri");
    break;
  case 6:
    console.log("Sat");
    break;
  default:
    console.log("Invalid day");
}

{
  let fruit = "apple";

  switch (fruit) {
    case "apple":
      console.log("red");
      break;
    case "mango":
      console.log("yellow");
      break;
    default:
      console.log("invalid fruit");
  }
}

//ternary operator

//condition ? expressionTrue : expressionFalse;

{
  let age = 24;
  let result = age ? "Adult" : "Minor";
  console.log(result);
}

//flasy values
/*
1. 0
2. undefined
3. null
4. ""
5. 0n
6. false
7. NaN
*/

//everything else is truthy
/*
0
[]
{}
*/

{
  let username = "";

  if (username) {
    console.log("Welcome");
  } else {
    console.log("Please enter your username");
  }
}

//logical operations in conditions

//&&
{
  let age = 23;
  let hasTicket = true;

  if (age >= 18 && hasTicket) {
    console.log("Entry allowed");
  }
}

//||
{
  let isAdmin = false;
  let isModerator = true;

  if (isAdmin || isModerator) {
    console.log("Access granted");
  }
}

//!
{
  let isLoggedIn = false;

  if (!isLoggedIn) {
    console.log("Please log in");
  }
}

//strict equality vs loose equality
{
  console.log(5 == "5");
  console.log(5 === "5");
}

//SECTION 4 -- STRING AND ARRAY METHODS

//string
//string is a sequence of characters

{
  let name = "Barbie";

  console.log(name[0]);
  console.log(name.toLowerCase());
  console.log(name.length);
}

//string methods
/*
    trim()
    trimStart()
    trimEnd()
    slice(start, end) 
    includes()
    indexOf()
    lastIndexOf()
    startsWith()
    endsWith()
    replace()
    split() == converts the string into an array
    repeat()
    concat()

*/

//array
//arry stores multiple values in a single variable

//array methods
/*
push()
pop()
unshift()
shift()
slice(start, end)
splice(start, delete, item1, item2..)


//searching arrays
indexOf()
lastIndexOf()
includes()
find()
findIndex()
*/

//push() and unshi(ft() returns the new array length
//pop() and shift() returns the removed element

//find()

{
  let nums = [5, 12, 18, 25, 30];

  let result = nums.find((num) => num > 15);

  console.log(result);
  //it returns the first element that satisfies the condition
}

//findIndex() works similarly but returns the index

{
  let nums = [5, 12, 18, 25, 30];

  let result = nums.findIndex((num) => num > 15);

  console.log(result);
}

//transforming arrays

//forEach()
//executes a callback function for each array element
{
  let nums = [1, 2, 3];

  nums.forEach((num) => {
    console.log(num);
  });
}

//map()
//creates a new array by transforming each element
{
  let nums = [1, 2, 3, 4];

  let doubled = nums.map((num) => num * 2);

  console.log(doubled);
}

//filter
//creates a new array containing only the elements that satisfy a condition

{
  let nums = [10, 15, 20, 25, 30];

  let result = nums.filter((num) => num >= 20);

  console.log(result);
}

//reduce()
//combines them into a single accumulated result

//syntax
/*
array.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
    }, initialValue);
*/

{
  let nums = [10, 20, 30];

  let total = nums.reduce((acc, curr) => {
    return acc + curr;
  }, 0);

  console.log(total);
}

//sort()
//sort array elements and modifies the original array
{
  let fruits = ["mango", "apple", "banana"];

  fruits.sort();

  console.log(fruits);
}

//doesn't work with numbers
//we have to use this

{
  let nums = [100, 5, 25, 10];

  nums.sort((a, b) => a - b);

  console.log(nums);

  //for descending order

  //nums.sort((a, b) => b - a);
}

//reverse()
//reverse the order of elements and modifies the original array

//concat()
//combines two or more arrays into a new array
{
  let first = [1, 2];
  let second = [3, 4];

  let result = first.concat(second);
  console.log(result);
}

//join()

//converts array elements into a string using a separator

{
  let alphabets = ["a", "b", "c", "d"];

  console.log(alphabets.join(", "));
}

//split() converts string into an array
//join() converts an array into a string

//mutating method
/*
sort()
reverse()
splice()
*/

//non-mutating alternative
/* 
toSorted()
toReverse()
toSpliced()
*/

//mutuating means changing the original array while non-mutuating means leaving the original array unchanged

//method chaining

//method chaining means calling multiple methods one after another on the same result

{
  let numbers = [1, 2, 3, 4, 5, 6];

  let result = numbers.filter((num) => num % 2 === 0).map((num) => num * 2);

  console.log(result);
}

//callback functions
//a callback is simply a function passed as an argument to another function

{
  function greet(name) {
    console.log(`Hello ${name}!`);
  }

  function processUser(callback) {
    callback("Barbie");
  }

  processUser(greet);
}

{
  function calculate(num, callback) {
    callback(num);
  }

  function double(num) {
    console.log(num * 2);
  }

  calculate(5, double);
}

//basic callback syntax
{
  function firstFunc(callback) {
    callback();
  }

  function secondFunc() {
    console.log("Hello!");
  }

  firstFunc(secondFunc);
}

//callback with parameters

{
  function firstFunc(callback) {
    callback("Barbie");
  }

  function secondFunc(name) {
    console.log(`Hello ${name}`);
  }

  firstFunc(secondFunc);
}

//callback using anonymous function
{
  function processUser(callback) {
    callback("Barbie");
  }
  processUser(function (name) {
    console.log(`Hello ${name}`);
  });
}

//callback using an arrow function

{
  function processUser(callback) {
    callback("Barbie");
  }

  processUser((name) => {
    console.log(`Hello ${name}`);
  });
}

//in array methods, the callback is executed for each element

{
  let nums = [10, 20, 30];

  nums.map(function (num) {
    return num * 2;
  });
}

//can also use arraow functions
//nums.map(num => num * 2)

//1.
{
  let message = "js is fun";
  console.log(message.toUpperCase());
}

//2.
{
  let name = "     Barbie   ";
  console.log(name.trim());
}

//3.
{
  let message = "I am learning JavaScript";

  console.log(message.includes("JavaScript"));
}

//4.
{
  let lang = "JavaScript";
  console.log(lang.slice(4, 10));
}

//5.
{
  let fruits = "apple, banana, mango";

  console.log(fruits.split(", "));
}

//6.
{
  let fruits = ["apple", "mango", "banana", "kiwi", "cherry"];
  console.log(fruits.push("pineapple"));
  console.log(fruits.shift());
}

//7.
{
  let array = [1, 2, 3, 4, 5, 6];
  console.log(array.slice(0, 3));
  console.log(array.splice(2, 2));
}

//8.
{
  let nums = [10, 20, 30, 40, 50];
  console.log(nums.indexOf(30));
}

//9.
{
  let nums = [2, 4, 6, 8];
  let doubled = nums.map((num) => num * 2);
  console.log(doubled);
}

//10.
{
  let nums = [20, 60, 40, 80, 100];
  let greaterThan50 = nums.filter((num) => num > 50);
  console.log(greaterThan50);
}

//11.
{
  let nums = [10, 20, 30, 40, 50];
  let greaterThan25 = nums.find((num) => num > 25);
  console.log(greaterThan25);
}

//12.
{
  let nums = [10, 20, 30, 40];
  let red = nums.reduce((acc, curr) => acc + curr);
  console.log(red);
}

//13.
{
  let nums = [100, 5, 25, 10];
  let sorting = nums.sort((a, b) => a - b);
  console.log(sorting);
}

//14.
{
  let numbers = [5, 10, 15, 20, 25, 30];

  let combined = numbers.filter((num) => num > 10).map((num) => num * 3);
  console.log(combined);
}

//SECTION 5 -- CONTROL FLOW WITH LOOPS

//for loop

/*
for (initialization; condition; update) {
}
*/

{
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
}

//while loop

/* while (condition) {
}
*/

{
  let i = 1;

  while (i <= 5) {
    console.log(i);
    i++;
  }
}

//do...while loop

/*
do {
} while (condition)
 */
{
  let i = 1;

  do {
    console.log("i", i);
    i++;
  } while (i <= 5);
}

//for...of loop

/*
for (let value of iterable) {
}
*/

{
  let fruits = ["apple", "orange", "mango", "cherry"];

  for (let fruit of fruits) {
    console.log(fruit);
  }

  let word = "Barbie";

  for (let character of word) {
    console.log(character);
  }
}

//for...in loop

/*
for (let key in object) {
}
*/

{
  let student = {
    name: "barbie",
    age: 23,
    class: "postgraduate",
    subject: "math",
  };

  for (let key in student) {
    console.log(key);
    console.log(student[key]);
  }
}

//break

//break immdediatelt terminates a loop

{
  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      break;
    }
    console.log(i);
  }
}

//continue

//continue skips the current iteration and moves to the next one

{
  for (let i = 1; i <= 5; i++) {
    if (i == 3) {
      continue;
    }
    console.log(i);
  }
}

//break = exit the loop
//continue = skip the iteration

//nested loops
//a nested loop is simply a loop inside another loop

{
  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
      console.log(i, j);
    }
  }
}

//Iterating over a 2D array
{
  let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  console.log(matrix[0][0]);

  //using nested loops

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      console.log(matrix[i][j]);
    }
  }
}

//looping through arrays using indexes

{
  let fruits = ["Apple", "Mango", "Banana"];

  for (let i = 0; i < fruits.length; i++) {
    console.log(i, fruits[i]);
  }
}

//entries() with for...of
// {
//     for (let [index, fruit] of fruits.entries()) {
//         console.log(index, fruit);

//     }
// }

{
  let colors = ["red", "blue", "green", "purple"];

  for (let [index, color] of colors.entries()) {
    console.log(color, index);
  }
}
//loop performance and practical best practices

{
  let fruits = ["Apple", "Mango", "Banana"];

  for (let i = 0, len = fruits.length; i < len; i++) {
    console.log(fruits[i]);
  }
}

//practical exercises

//1.
{
  for (let i = 1; i <= 20; i++) {
    console.log(i);
  }
}

//2.
{
  for (let i = 2; i <= 50; i += 2) {
    console.log(i);
  }
}

//3.
{
  for (let i = 10; i >= 1; i--) {
    console.log(i);
  }
}

//4.
{
  for (let i = 5; i <= 50; i += 5) {
    console.log(i);
  }
}
//5
{
  let sum = 0;

  for (let i = 1; i <= 100; i++) {
    sum += i;
  }
  console.log(sum);
}

//6.
{
  let i = 1;
  while (i <= 10) {
    console.log(i);
    i++;
  }
}

//7.
{
  let i = 5;

  do {
    console.log(i);
    i++;
  } while (i <= 1);
}

//8.
{
  let fruits = ["apple", "orange", "mango", "pomegranate"];
  for (const fruit of fruits) {
    console.log(fruit);
  }
}

//9.
{
  let student = {
    name: "barbie",
    age: 23,
    department: "computer science",
    year: "4th year",
  };

  for (const key in student) {
    // console.log(key);
    console.log(key, student[key]);
  }
}

//10.
{
  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      continue;
    }

    if (i === 8) {
      break;
    }

    console.log(i);
  }
}

//11.
{
  for (let i = 1; i <= 5; i++) {
    let star = "";
    for (let j = 1; j <= i; j++) {
      star += "*";
    }
    console.log(star);
  }
}

//12.
{
  let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  for (let i = 0; i < matrix.length; i++) {
    let row = "";
    for (let j = 0; j < matrix[i].length; j++) {
      row += matrix[i][j] + " ";
      
    }
    console.log(row);
    
  }
}

//13.
{
  let arr = [12, 45, 7, 89, 23, 56];

  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  console.log(largest);
  
  
}

//SECTION 7 -- OBJECT LITERALS AND MATH OBJECTS


//object stores data in key-value pairs

{
  const student = {
    name: "Barbie",
    age: 23,
    department: "Computer Science",
    isEnrolled: true 
  };
  console.log(student);

  //dot notation
  console.log(student.name);

  //bracket notation
  console.log(student["age"]);
  
  //adding and updating properties
  student.city = "Hyderabad";
  console.log(student);
  
  
//update the existing property
student.age = 24;
console.log(student.age);  

//deleting properties
delete student.city;
console.log(student);

}


//a const object cannot be reassigned, but its properties can be modified

{
  const user = {
    name: "Barbie"
  };

  user.name = "Alex"; //allowed

  console.log(user);
  
}

//object methods
//functions in object called as method
{
  const user = {
    name: "Barbie",

    greet: function() {
      console.log("Hello!");
      
    }
  };
  user.greet();
}

//modern method syntax
{
  const user = {
    name: "Marinette",
    greet() {
      console.log("Hello!");
      
    }
  };
  user.greet();
}

//this keyword
{
  const user = {
    name: "Barbie",

    greet() {
      console.log(`Hellom ${this.name}!`);
      
    }
  };

  user.greet();
}

//nested objects
{
  const student = {
    name: "Barbie",
    age: 23,

    address: {
      city: "Hyderabad",
      country: "India"
    }
  };

  console.log(student.address.city);
  console.log(student.address.country);  
}

//object destructuring
{
  const user = {
    name: "Barbie",
    age: 23,
    city: "Hyderabad"
  };

  const {name, age} = user;

  console.log(name);
  console.log(age);
  
  //renaming variables
  const {name: username} = user;
  console.log(username); 

  //set default values
  const {country = "India"} = user;
  console.log(country);
  console.log(user);
  
  
}

//object methods
//object.keys()
//object.values()
//object.entries()
{
  const user = {
    name: "Barbie",
    age: 23,
    city: "Hyderabad"
};

console.log(Object.keys(user));


//Object.values()
console.log(Object.values(user));


//Object.entries()
console.log(Object.entries(user));

//loop through these entries
for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
  
}

//checking whether a property exists
//Object.hasOwn()
console.log(Object.hasOwn(user, "name"));

//optional chaining
console.log(user.address?.city);

}

//spead syntax with objects
{
  const user = {
    name: "Barbie",
    age: 23,
  };

  const updatedUser = {
    ...user,
    city: "Hyderabad"
  };

  console.log(updatedUser);
  
}

//PART 2
//math object

{
  console.log(Math.max(10, 20, 30, 40));
  console.log(Math.min(10, 20, 30, 40));
}

//using these with array
{
  const nums = [10, 20, 30, 40,];

  console.log(Math.max(...nums));
  console.log(Math.min(...nums)); 
}

//random numbers
{
  console.log(Math.random());

  //integer between 1 to 10
  console.log(Math.floor((Math.random() * 10) + 1));
  

  //formula
  //Math.floor(Math.random() * (max - min + 1) + mins);

  console.log(Math.PI);
  
  
  
}

//1.
{
  const student = {
    name: "Barbie",
    age: 23,
    department: "Computer Science",
    grade: "A+"
  };
  console.log(student.name);
  console.log(student["age"]);
  
  student.grade = "O+";
  student.city = "Hyderabad";
  delete student.department;
  console.log(student);
}

//2.
{
  const user = {
    name: "Barbie",
    greet() {
      console.log(`Hello, ${this.name}!`);
      
    }
  }

  user.greet();
}

//3.
{
  const obj = {
    name: "Barbie",
    address: {
      city: "Hyderabad",
      country: "India"
    }
  }
  console.log(obj.address.city);
  
}

//4.
{
  const student = {
    name: "Barbie",
    age: 23,
    city: "Hyderabad",
    country: "India"
  };

  const {name: username, age} = student;
  console.log(username);
  console.log(age);
  
 console.log(Object.keys(student));
 console.log(Object.values(student));
 console.log(Object.entries(student));
 console.log(Object.hasOwn(student, "name"));
  console.log(Object.hasOwn(student, "salary"));

}

//5.
{
  const user = {
    name: "Barbie"
  };
  console.log(user.address?.city);
  
}

//6.
{
   const student = {
    name: "Barbie",
    age: 23,
    city: "Hyderabad",
    country: "India"
  };

  const updatedStudent = {
    ...student,
    email: "barbie@example.com"
  }

  console.log(updatedStudent);
  
}

//7.
{
  console.log(Math.round(7.8));
  console.log(Math.floor(7.8));
  console.log(Math.ceil(7.8));
  console.log(Math.abs(-45));

  const nums = [12, 45, 7, 89, 23, 56];

  console.log(Math.max(...nums));
  console.log(Math.min(...nums));

  console.log(Math.floor(Math.random() * (100 - 1 + 1) + 1));
console.log(Math.floor(Math.random() * 100) + 1);

  //Math.floor(Math.random() * (max - min + 1) + min); 
}

//SECTION 7 - FUNCTIONS AND SCOPES

//function
//function is a reusable block of code desgined to perform a particular task
{
function greet() {
  console.log("Hello, Barbie!");
}
greet();
greet();
}

//function parameters and arguments

//parameters are variables listed in the function 

//arguments are the actual values passed when calling the function
{
function greet(name){
  console.log(`Hello, ${name}!`);
  
}
greet("Barbie");


//multiple parameters

function add(a, b) {
  console.log(a + b);
  
}
add(4, 5);
}

//return statement

//return statement sends a value back from a function

{
  function add(a, b) {
    return a + b;
  }
  let result = add(10, 20);
  console.log(result);
}

{
  greet();

  function greet() {
    console.log("Hello!");
    
  }
}

//function expression
{
  const greet = function() {
    console.log("Hi!");
    
  };

  greet();
}

{
  // greet(); // ReferenceError

const greet = function() {
    console.log("Hello!");
};
}

//arrow functions 
{
  const greet = () => {
    console.log("Yo!");
    
  }

  greet();


  //with parameters

  const add = (a, b) => {
    return a + b;
  };

  console.log(add(10, 20));

  //for a single expression, u can use implicit return

  const sub = (a, b) => a + b;
  console.log(add(10, 20));
}

//default parameters
{
  function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
    
  }
  greet("Barbie")
  greet()

  //null doesn't trigger the default
  greet(null);
}

//rest parameters
{
  function add(...numbers) {
    console.log(numbers);
    
  }

  add(10, 20, 30, 40);
}

//use array methods
{
  function calculateTotal(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
  }
  console.log(calculateTotal(10, 20, 30));
  
}

//callback functions
{
  function greet(name, callback) {
    console.log(`Hello, ${name}`);
    callback();
    
  }

  function sayGoodbye() {
    console.log("Goodbye!");
    
  }

  greet("Barbie", sayGoodbye);
}


//higher order function

//accepts another function as an argument or
//returns another function

{
  function calculate(a, b, operation) {
    return operation(a, b);
  }

  function add(a, b) {
    return a + b;
  }

  function multiply(a, b) {
    return a * b;
  }

  console.log(calculate(10, 5, add));
  console.log(calculate(10, 5, multiply));
  
  
}
//immediately inovked function expression
{
  (function() {
    console.log("I execute immediately!");
    
  }) ();

  //arrow function version
  (() => {
    console.log("Hello from IIFE!");
    
  })();
}

//SCOPE

//global scope
{
  const name = "Barbie";

  function greet() {
    console.log(name);   
  }
  greet();
  console.log(name);
}

//function scope
{
  function greet() {
    const message = "Hello!";
    console.log(message);
    
  }
  greet();

  //console.log(message); //ReferenceError
}

//block scope
{
  if (true) {
    let age = 23;
    const name = "Barbie";

    console.log(age);
    console.log(name);  
  }
}

//lexical scope
{
  const name = "Barbie";

  function outer() {
    const age = 23;

    function inner() {
      console.log(name);
      console.log(age);   
    }
    inner();
  }
  outer();
}

//scope chain
{
  const name = "Barbie";

  function outer() {
    const age = 23;

    function inner() {
      const city = "Hyderabad";

      console.log(name);
      console.log(age);
      console.log(city);
      
      
      
    }

    inner();
  }

  outer();
}

//closures
{
  function counter() {
    let count = 0;


    return function() {
      count++;
      console.log(count);
      
    };
  }

  const increment = counter();

  increment();
  increment();
  increment();
}

//hoisting
{
  greet();

  function greet() {
    console.log("Hi!");
    
  }
}

//TDZ - Temporal Dead Zone

//this keyword in functions

{
  const user = {
    name: "Barbie",

    greet() {
      console.log(this.name);
      
    }
  };

  user.greet();
}

// {
//   function greet() {
//     console.log(this);
    
//   }

//   greet();
// }

{
  const user = {
    name: "Barbie",

  greet() {
    const sayHello = () => {
      console.log(this.name);
      
    };

    sayHello();
  }
  };
  user.greet();
}

//1.
{
  function greet() {
    console.log("Welcome to JavaScript!");
    
  }
  greet();
}

//2.
{
  function add(a, b) {
    return a + b;
  }

console.log(add(2, 3));

}

//3.
{
  function num(a) {
    return a ** 2;
  } 

  console.log(num(5));
  
}

//4.
{
  function evenOrOdd(num) {
  if (num % 2 === 0) {
    console.log(`${num} is even`);
    
  } else {
    console.log(`${num} is odd`);
  }
  }
  evenOrOdd(5);
}

//5. arrow function 
{
const greet = (name) => {
  console.log(`Hello, ${name}!`);
  
};
greet("Barbie");
}

//6.
{
  function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
    
  }
  greet();
  greet("Alex");
}

//7.
{
  function rest(...nums) {
    return nums.reduce((acc, curr) => acc + curr, 0);
    
  }

  console.log(rest(10, 20, 30));
  
}

//8.
{
  function cb(name, callback) {
    console.log(`Hi, ${name}`);
    console.log(callback());
    
  }

  function add(a, b) {
    return a + b;
  }

  cb("Barbie", () => add(2, 3));
  
}

{
  function cb(name, callback) {
    console.log(`Hello, ${name}`);
    callback();
  }

  function sayGoodbye() {
    console.log("Goodbye!");
    
  }
  cb("Barbie",sayGoodbye);
  
}

//9.
{
  function calculate(a, b, operation) {
  return operation(a, b);
};

const add = (a, b) => a + b;

const multiply = (a, b) => a * b;

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply));
}

//10.
{
(function() {
console.log("JS revision");
})();
}

//11.
{
  let name = "Barbie";

  function student(age, city) {
console.log(`Hi, ${name}!`);
console.log(`You're ${age} years old`);
console.log(`You're from ${city}`);
  }
  student(23, "Hyderabad");
}

//12.
{
  if (true) {
    let name = "Barbie";
    console.log(name);
    
  }
  //console.log(name);
  
}

//13.
{
function outer() {
  let name = "Barbie";
  function inner() {
    let age = 23;
    let city = "Hyderabad";
    console.log(name, age, city);
    
  }
  inner();
}
outer();
}

//14.
{
  function counter() {
    let count = 0;

    function increment() {
      console.log(count);
      count++;
      
    }
   return increment;
  }
  const result = counter();
  result();
  result();
  result();
}

//15.
{
  console.log(age);

  var age = 23;
  
}
{
  var age;
  console.log(age);
  age = 23;
  
}
{
  // console.log(age);
  // let age = 23;
  
}

//16.
{
  const student = {
    name: "Barbie",
    age: "23",
    introduce: function() {
      console.log(`My name is ${this.name}`);
      console.log(`I am ${this.age} years old`);
      
      
    }
  
  };
  student.introduce();
}

//17.
{
function cf(celsius) {
  return (celsius * 9/5) + 32;
}
console.log(cf(0));

}
{
  let total = 0;

  function addTotal(num) {
    total += num;
    return total;
  }
  console.log(addTotal(5));
  
}

//18.
{
  function double(num) {
    return num * 2;
  }

  function addTen(num) {
    return num + 10;
  }

  function calculate(num) {
    return addTen(double(num));
  }

  console.log(calculate(5));
  
}

//SECTION 8 -- MODERN JS FEATURES 

//array destructuring

//traditionla approach
{
  const fruits = ["apple","orange", "pineapple", "kiwi"];

  let first = fruits[0];
  let second = fruits[1];

  console.log(first);
  console.log(second);
}

//modern approach
{
   const fruits = ["apple","orange", "pineapple", "kiwi"];

   let [first, second ] = fruits;

   console.log(first);
   console.log(second);

   //skip elements
   //let [first, , third] = fruits;   
   
}

//object destructuring 
{
  const student = {
    name: "Barbie",
    age: 23,
    city: "Hyderabad"
  };

  const {name, age, city} = student;
  console.log(name);
  console.log(age);
  console.log(city);  

  //you can rename variables
  //const {name: studentName} = fruits;
  

  //you can provide default values
  //const {name = "Guest"} = student;

}



//spread operator

//with arrays
{
  const nums = [10, 20, 30];
  console.log(...nums);
  
}

//copying an array
{
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log(original);
console.log(copy);


}


//combining arrays
{
  const a = [1, 2];
  const b = [3, 4];

  const combined = [...a, ...b];
  console.log(combined);
  
}

//with objects
{
  const student = {
    name: "Barbie",
    age: 23
  };

  const updatedStudent = {
    ...student,
    city: "Hyderabad"
  };

  console.log(updatedStudent);
  
}

//spread creates a shallow copy, not a completely independent deep copy.

//rest parameters

//rest collects multiple arguments into a single array


{
function calculateTotal(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(calculateTotal(10, 20, 30));

}


//template literals
{
  const name = "Barbie";
  const age = 23;

  console.log(`Hello, ${name}! Your are ${age} years old.`);
  
  //you can also perform calculations
  console.log(`Total: ${10 + 20}`);


  //multiline strings
  const message = `
  Hello Barbie!
  Welcome to JavaScript,
  Keep learning!`;

  console.log(message);
  
}

//regular functions
{
  function add(a, b) {
    return a + b;
  }
}

//arrow functions
{
  const add = (a, b) => a + b;
}

//single parameter
{
  const square = num => num ** 2;
}

//multiple statements
{
  const greet = name => {
    console.log(`Hello, ${name}!`);
    return name.length;
    
  };
  greet("Barbie")
}

//default parameters
{
  function greet(name = "Guest") {
    console.log(`Hello, ${name}`);
    
  }
  greet();
  greet("Barbie");

  //important distinction
  greet(undefined);
  greet(null);
}

//enhanced object literals

//traditional
{
  const name = "Barbie";
  const age = 23;

  const student = {
    name: name,
    age: age
  };
  console.log(student);
  
}

//modern
{
  const name = "Barbie";
  const age = 23;

  const student = {
    name,
    age,
  };
  console.log(student);
}

//you can also define methods without writing function:
{
  const student = {
    name: "Barbie",

    greet() {
      console.log(`Hello, I'm ${this.name}`);
      
    }
  };
  student.greet();
}

//optional chaining

//without optional chaining
{
const student = {
  name: "Barbie"
};
//console.log(student.address.city);
//throws TypeError


//with optional chaining
console.log(student.address?.city);

}

//you can also use it with methods
{
  const user = {};
  user.greet?.();
  console.log(user);
  
}

//nullish coalescing
{
  let username;
  console.log(username ?? "Guest");
  
  console.log(0 || 100);
  console.log(0 ?? 100);
  //|| uses the right side when the left side is falsy
  //?? uses the right side only when the left side is null or undefined
  
}

//short circuit evaluation
{
  const isLoggedIn = true;

  isLoggedIn && console.log("Welcome");
  
}

{
  const username  = "";

  const displayName = username || "Guest";

  console.log(displayName);
  
}

//modules -- import and export

  export function add(a, b) {
    return a + b;
  }

  export const PI = 3.14159;

  export default function greet() {
    console.log("Hello Barbie!");
    
  }


//1.
{
  const fruits = ["apple", "orange", "mango", "pineapple"];

  const [first, ,third] = fruits;
  console.log(first, third);
  
 }

 //2.
 {
  let student = {
    name: "Barbie",
    age: 23
  }

  let {name: studentName, age} = student;
  console.log(studentName, age);
  
 }

 //3.
 {
let arr1 = [1, 2];
let arr2 = [3, 4];

let combined = [...arr1, ...arr2];
console.log(combined);
 }

 //4.
 {
  let fruits = ["apple", "orange", "mango", "cherry"];

  let copy = [...fruits, "pineapple"];
  console.log(copy);
  console.log(fruits);
  
  
 }

 //5.
 {
  function add(...nums) {
    return nums.reduce((acc, curr) => acc + curr, 0);
  }
  console.log(add(10, 20, 30));
  
 }

 //6.
 {
  let name = "Barbie";
  let age = 23;
  let city = "Hyderabad";

  let message = `${name} is ${age} years old. She lives in ${city}`;
  console.log(message);
 }

 //7.
 {
  const sq = (num) => num ** 2;
  console.log(sq(4));
   
 }

 //8.
 {
  function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
    
  }
  greet();
  greet("Barbie");
 }

 //9.
 {
const name = "Barbie";
const age = 23;

const student  = {
  name,
  age
}
console.log(student);

 }

 
 //10.
 {
  const student = {
    name: "Barbie"
  };
  console.log(student.address?.city);
  
 }

//11.
 {
console.log(0 || 100);
console.log(0 ?? 100);
 }

 //12.
 
  export const PIs = 3.141;

  export function sub(a, b) {
    return a - b;
  }


//SECTION 9 -- MODERN ARRAY METHODS AND ES6 FEATURES

//forEach()
{
  const fruits = ["apple", "mango", "orange"];

  fruits.forEach(function(fruit) {
    console.log(fruit);
    
  });

  //using an arrow function

  fruits.forEach(fruit => console.log(fruit)
  );

  //you can also access the index
  fruits.forEach((fruit, index) => {
    console.log(index, fruit);
    
  })
}

 
//map
{
  const nums = [1, 2, 3, 4];

   const doubled = nums.map(num => num * 2);
   console.log(doubled);

   //product prices
   const price = [100, 200, 300];

   const discountPrice = price.map(price => price * 0.9);
   console.log(discountPrice);
   
   
}

//filter()
{
  const nums = [10, 15, 20, 25, 30];

  const evenNumbers = nums.filter(num => num % 2 === 0);

  console.log(evenNumbers);
  

  //filtering products
  const products = [
    {name: "Laptop", price: 50000},
    {name: "Mouse", price: 500},
    {name: "Keyboard", price: 1500}
  ];

  const affordable = products.filter(product => product.price < 2000);

  console.log(affordable);
  
}

//find() and findIndex()
{
  const nums = [10, 20, 30, 40];

  const result = nums.find(num => num > 20);

  console.log(result);
  

  //findIndex() returns the index of the first matching elements
  const index = nums.findIndex(num => num > 20);
  console.log(index);
  
}

//if no match:
//find() returns undefined
//findIndex() returns -1


//some() and every()

//these methods return boolean values (true or false)
{
  const nums = [1, 3, 5, 8];

  const hasEven = nums.some(num => num % 2 === 0);

  console.log(hasEven);
  
}

//every()
{
  const nums = [2, 4, 6, 8];
  const allEven = nums.every(num => num % 2 === 0);

  console.log(allEven);
  
}

//reduce()
/* array.reduce((acc, curr) => {
  return acc + curr}, initial);*/

//example
{
  const nums = [10, 20, 30];
  const total = nums.reduce((acc, curr) => {
    return acc + curr;
  }, 0);

  console.log(total);
  

  //shopping cart
  const cart = [
    {name: "Mouse", price: 500},
    {name: "Keyboard", price: 1500},
    {name: "Headphones", price: 2000}
  ];

  const t = cart.reduce((acc, product) => {
    return acc + product.price;
  }, 0);

  console.log(t);
  
}

//sort()
{
  const nums = [100, 5, 20, 3];
  nums.sort();
  console.log(nums);

}

 //for numerical values
 {

  //ascending order
  const nums = [100, 5, 20, 3];
  nums.sort((a, b) => a - b);
  console.log(nums);
  

  //descending order
  nums.sort((a, b) => b - a);
  console.log(nums);
  

  //sorting strings
  const names = ["Zara", "Barbie", "Alex"];
  names.sort();
  console.log(names);

  //for more language-aware string comparison, use localeCompare();

  names.sort((a, b) => a.localeCompare(b));
  
 }

 //sort() mutates the original array
 {
  const nums = [40, 10, 30, 20];
  const sorted = [...nums].sort((a, b) => a - b);
  console.log(sorted);
  
 }

 //flat() and flatMap()

 //flat creates a new array with nested arrays flattened
 {
  const nums = [1, 2, [3, 4], [5, 6]];
  console.log(nums.flat());;
   

  //can specify depth
  const arr = [1, [2, [3, 4]]];
  console.log(arr.flat(2));
  
 }

 //flatMap()
 {
  const nums = [1, 2, 3];
  const result = nums.flatMap(num => [num, num * 2]);
  console.log(result);
  
 }

 {
  const nums = [2, 4];
  const result = nums.flatMap(num => [num + 1]);
  console.log(nums);
  
 }

//list of products
{
  const products = [
    {name: "Shirt", sizes: ["S", "M", "L"],
    },
    {name: "Shoes", sizes: ["7", "8", "9"]}
  ];

  const sizes = products.map(product => product.sizes);
  console.log(sizes);
  

  const s = products.flatMap(product => product.sizes);
  console.log(s);
  
}

//includes() and indexOf()
//both help search for values in arrays
{
  const fruits = ["apple", "orange", "mango", "cherry"];
  console.log(fruits.includes("mango"));
  console.log(fruits.includes("banana"));
  
  console.log(fruits.indexOf("mango"));
  console.log(fruits.indexOf("banana"));
  
  
}

//array.from() and array.of()

{
  const name = "Barbie";
  const letters = Array.from(name);
  console.log(letters);

  const numbers = Array.from("123", Number);
  console.log(numbers);
  
  
}

//Array.of()
{
  const nums = Array.of(5);
  console.log(nums);
  

  console.log(Array(5));
  console.log(Array.of(5));
  
  
}

//set - collection of unique values
{
  const nums = [1, 2, 2, 3, 3, 4];
  
  const unique = new Set(nums);
  console.log(unique);
  
  const arr = [...new Set(nums)];

  console.log(arr);
  
}

//useful methods
{
  const fruits = new Set(["apple", "mango"]);

  fruits.add("orange");
  fruits.delete("apple");

  console.log(fruits.has("mango"));
  console.log(fruits.size);
  
  
}

//map
{
  const student = new Map();

  student.set("name", "Barbie");
  student.set("age", 23);
  student.set("city", "Hyderabad");

  console.log(student.get("name"));
  console.log(student.has("age"));
  console.log(student.size);

  student.delete("city");

}

{
  const student = new Map();
  student.set("name", "Barbie");
  student.set("name", "Ken");

  console.log(student.get("name"));
  console.log(student.size);

  student.delete("city");

  console.log(student);
 
}

//looping through a map
// {
//   for (const [key, value] of student) {
//     console.log(key, value);
    
//   }
// }

//1.
{
  const fruits = ["apple", "orange", "pineapple", "mango"];

 fruits.forEach((fruit, index) => {
  console.log(index, fruit);
  
 } );
}

//2.
{
  const nums = [2, 3, 4, 5];
 const square = nums.map((num) => num ** 2
  );
  console.log(square);
}

//3.
{
  const nums = [10, 20, 30, 40, 50, 60, 70, 80];

  const greaterThan50 = nums.filter((num) => num > 50);
  console.log(greaterThan50);
  
}

//4.
{
  const students = [
    {name: "Alex", age: 23},
    {name: "John", age: 19},
    {name: "Chloe", age: 22},
    {name: "Sebastian", age: 25}
  ];
  
const older = students.find((student) => student.age > 20 );
console.log(older);
}

//5.
{
  const products = [
    {name: "Keyboard", price: 2020},
     {name: "Mouse", price: 200},
      {name: "Monitor", price: 50000},
       {name: "Headset", price: 1004}
  ];

 const findK = products.findIndex((product) => product.name === "Keyboard");
  console.log(findK);
  
}

//6.
{
  const nums = [1, 2, 3, 4 , -5];
  const negative = nums.some((num) => num < 0);
  console.log(negative);
  
}

//7.
{
    const nums = [1, 2, 3, 4 , -5];

    let positive = nums.every((num) => num > 0 );
    console.log(positive);
    
}

//8.
{
  const cart = [
    {name: "Keyboard", price: 2020},
     {name: "Mouse", price: 200},
      {name: "Monitor", price: 50000},
       {name: "Headset", price: 1004}
  ];

  const totalPrice = cart.reduce((acc, curr) => acc + curr.price, 0);
  console.log(totalPrice);
  
}

//9.
{
const nums = [3, 100, 200, 4, 6];

const ascending = [...nums].sort((a, b) => a - b);
const descending = [...nums].sort((a, b) => b - a);
console.log(ascending);
console.log(descending);
}

//10.
{
  let arr = [1, [2,[ 3]]];
  let newArray = arr.flat(2);

  console.log(newArray);
  
}

//11.
{
  let array = ["apple", "apple", "orange", "orange"];

  let unique = new Set(array);
  
  console.log(unique);
  
}

//12.
{
  const student = new Map();

  student.set("name", "barbie");

  student.set("age", 23);
  
  student.set("city", "hyderabad");

  console.log(student);
  

}