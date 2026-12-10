//JS CORE FUNDAMENTALS

/*
1. variables
2. data types
3. functions
4. scope
5. arrays
6. objects
7. loops
8. destructuring
9. spread/rest
10. template literals
*/

//1. variables 
//variables store data that can be accessed and used in your program

// {
//     let variableName1 = value;
//     const variableName2 = value;
//     var variableName3 = value;
// }

//example
{
    let age = 23;
    const name = "Barbie";
    var city = "Hyderabad";

    console.log(name);
    console.log(age);
    console.log(city);
    
}

//let can be reassigned
//const cannot be reassigned
//var can be redeclared and reassigned

//2. data types
//JS has 7 primitive data types
/*
1. number
2. string
3. boolean
4. undefined
5. null
6. bigint
7. symbol
*/

{
    let username = "Barbie";
    let age = 23;
    let isActive = true;
    let score;
    let selectedItem = null;

    let bigNumber= 1234567890n;
    let id = Symbol("user");

    console.log(typeof username);
    console.log(typeof age);
    console.log(typeof isActive);
    console.log(typeof score);
    console.log(typeof selectedItem);
    console.log(typeof bigNumber);
    console.log(typeof id);   
}

//3. functions
//a function is a reusable block of code designed to perform a specific task

{
    function greet() {
        console.log("Hello");
        
    }
    greet();
}

//parameters and arguments
{
    function greet(name) {
        console.log(`Hello ${name}`);
        
    }
    greet("Barbie");
}

//name = parameter (placeholder)
//barbie = arguments (actual value)

//function with two parameters

{
function add(a, b) {
    console.log(a + b);
}
add(5, 2)
}

//return statement
{
    function multiply(a, b) {
        return a * b;
    }

    let result = multiply(2, 2);
    console.log(result);    
}

//arrow function
{
    const greet = () => {
        console.log("Hello");
        
    };

    greet();
}

//4. scope
//scope determines where a variable can be accessed

//three main types

//1. global scope
{
    let name = "Barbie";

    function greet() {
        console.log(name);
        
    }

    greet();
    console.log(name);
    
}

//2. function scope
{
    function greet() {
        let message = "Hello";
        console.log(message);    
    }
    greet();
    //console.log(message);   
}

//3. block scope
{
    if (true) {
        let age = 23;
        const name = "Barbie";
    }
    // console.log(age);
    // console.log(name);  
}

//5. arrays
{
    // let arrayName = [value1, value2, value3];
}

//example
{
let fruits = ["apple", "mango", "orange"];
console.log(fruits);
}

//zero-based indexing
{
    let colors = ["red", "blue", "green"];
    console.log(colors[0]);
    console.log(colors[1]);
    console.log(colors[2]);
    
    
//modifying elements

colors[1] = "yellow";
console.log(colors);

}

//useful array properties and methods
{
    let fruits = ["apple", "mango", "orange"];

console.log(fruits.length);
console.log(fruits.push("Banana"));
console.log(fruits.pop());
console.log(fruits.unshift("kiwi"));
console.log(fruits.shift());

console.log(fruits.includes("mango"));
console.log(fruits.indexOf("mango"));
}

//6. objects

// {
//     const objectName = {
//         key: value,
//         key: value
//     };
// }

//example 
{
    const student = {
        name: "Barbie",
        age: 23,
        department: "Computer Science"
    };

    //accessing properties

    console.log(student.name);
    console.log(student.age);
    console.log(student["department"]);


    //modifying properties

    student.age = 24;
    console.log(student.age);

    //adding a property

    student.city = "Hyderabad";
    console.log(student);
    

    //deleting a property
    delete student.age;
    console.log(student);   
} 

//7. loops

//loops execute a block of code repeatedly
//three basic loops

//1. for loop

//for (initialization; condition; update) {
//code }

//example
{
    for (let i = 0; i < 5; i++) {
        console.log(i);
        
    }
}

//while loop
{
    //while (condition) {
    //code }
}

//example
{
    let i = 0;
    while (i < 5) {
        console.log(i);
        i++;
    }
}

//do-while
{
    //do {
        //code
   // } while (condition);
}

//example 
{
    let i = 0;
    do {
        console.log(i);
        i++;
    } while (i < 5);
}

//8. destructuring
//destructuring allows you to extract values from arrays or properties from objects and assign them to variables


//1. array destructuring

{
    const fruits = ["apple", "mango", "orange"];

    const [first, second, third] = fruits;

    console.log(first);
    console.log(second);
    console.log(third);   
}

//2. object destructuring
{
    const student = {
        name: "Barbie",
        age: 23,
        department: "CSE"
    };

    const {name, age, department} = student;
    
    console.log(name);
    console.log(age);
    console.log(department); 
    
    
    //skipping array elements

    const numbers = [10, 20, 30];

    const [first, ,third] = numbers;

    console.log(first);
    console.log(third);
}

//9. spread and rest operators

//both use three dots (...) but their purposes are different

//1. spread operator

//spread expands elements of an array or properties of an object

//array example
{
const numbers = [1, 2, 3];

const newNumbers = [...numbers, 4, 5];

console.log(newNumbers);
}

//object example
{
    const student = {
        name: "Barbie",
        age: 23
    };

    const updateStudent = {
        ...student,
        city: "Hyderabad"
    };
    console.log(updateStudent);
    
}

//rest operator

//rest collects multiple values into a single array or object


//function example
{
    function add(...numbers) {
        return numbers.reduce((total, num) => total + num, 0);
    }
    console.log(add(10, 20, 30));
    
}

//destructuring example

{
    const numbers = [10, 20, 30, 40];

    const [first, ...rest] = numbers;

    console.log(first);
    console.log(rest);   
}


//10. template literals

//template literals alllow you to embed variables and expressions inside strings using backticks (`)

// {
//     `Your text ${expression}`
// }

//example

{
    const name = "Barbie";
    const age = 23;

    console.log(`My name is ${name} and I am ${age} years old.`);
    
}

//expression inside template literals
{
    let a = 10;
    let b = 20;

    console.log(`The sum is ${a + b}`);
    
}

//multiline strings
{
    const message = `Hello Barbie,
Welcome to JavaScript!
Keep learning.`;

    console.log(message);
    
}

//three common JS errors
//SyntaxError = Incorrect JS Syntax
//ReferenceError = Acessing an undeclared or inaccessible variable
//TypeError = Performing an operation a value's type doesn't support

import {add, PI} from "./two.js";

console.log(add(10, 20));
console.log(PI);

import greet from "./two.js";
greet();

import {sub, PIs} from "./two.js";
console.log(sub(10, 4));
console.log(PIs);

