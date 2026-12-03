//functions & scopes


//function definition

function sayHello() {
    console.log("Hello");
    
}

//function calling 

sayHello();


//function with arguments

function greetUser(name) {
    console.log(`Hello, ${name}`);
    
}

greetUser("Alice");
console.log("Bob");

function calAverage(a, b, c) {
    let avg = (a + b + c) / 3;
    console.log(avg);
    
}

calAverage(10, 20, 30);
calAverage(4, 5, 6);

//return keyword

function sum(a, b) {
    return a + b;
    console.log(`This will never run`);
    
}

let result = sum(10, 5);
console.log(result);

let total = sum(100, 200);
console.log(total);

sum(3, 4);

function add() {
    console.log(5+3);
    
}

add();

let result1 = add();
console.log(result1);

{
    function add() {
        return 5 + 3;
    }
    let result = add();
    console.log(result);

    console.log(result * 2);
    
    
}


//understanding scope
//global scope
//function scope
//block scope


//function scope

function showScore() {
    let score = 100; //function scope
    console.log(score);
    
}

showScore();

// console.log(score);


//block scope
{
    let secret = "Hidden";
    console.log(secret);
    
}

// console.log(secret);

//Another example

if (true) {
    let temp = 42;
}

//temp doesn't exist here

//lexical scope
//closure scope

function outer() {
    let x = 5;

    function inner() {
        console.log(x); //can see x
        let y = 10;
      console.log(y);
        
    }
    inner()
   // console.log(y); //error
    
}

outer()

//function expression

//function expression

const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 5));
console.log(multiply(10, 3));

//arrow function modern

const divide = (a, b) => {
    return a / b;
};
console.log(divide(4, 5));


//higher order functions

function repeatTask(func, n) {
    for (let i = 0; i < n; i++) {
        func();
    }
}

const alertUser = () => {
    console.log("Alert!");
    
}

repeatTask(alertUser, 3);

//another example

// function applyDiscount(price, discountFunc) {
//     return discountFunc(price);
// }

// const tenPercent = (price) => price * 0.9;
// const twentyPercent = (price) => price * 0.8;

// console.log(applyDiscount(100, tenPercent));

// console.log(applyDiscount(100, twentyPercent));


/* 
function functionName(value, functionParameter) {
return functionParameter(value)

const anotherFunction = (value) => {
    //do something with value
    return something;
    };
}
*/

function applyDiscount(price, discountFunc) {
    return discountFunc(price);
}

const tenPercent = (price) => price * 0.9;
const twentyPercent = (price) => price * 0.8;

console.log(applyDiscount(100, tenPercent));
console.log(applyDiscount(100, twentyPercent));

//method: long syntax


//traditional method syntax

const car = {
    brand: "Tesla",
    start: function() {
        console.log("Engine on");
        
    },
    stop: function() {
        console.log("Engine off");
        
    }
};

car.start();
car.stop();
console.log(car.brand);

//methods: shorthand syntax

//modern shorthand syntax

const mathTools = {
    add(a, b) {
        return a + b;
    },

    sub(a, b) {
        return a - b;
    },
    multiply(a, b) {
        return a * b;
    }
};

console.log(mathTools.add(5, 3));
console.log(mathTools.multiply(4, 7));


//shallow copy and deep copy
//shallow copy in nested objects case will modify the parent object property value, if cloned object property value is changed. But deep copy will not modify the parent object property value. 

{
    const original = {
        name: "John",
        address: {
            city: "London"
        }
};

const copy = { ...original};

copy.name = "Mike";
copy.address.city = "Paris";

console.log(original.name); //john
console.log(original.address.city); //paris

console.log(original === copy);
console.log(original.address === copy.address);


const copy1 = { ...original};
const copy2 = Object.assign({}, original);

// const arr = [...originalArray];
}

//deep copy 
{
    const original = {
        name: "John",
        address: {
            city: "London"
        }
    };

    const copy = structuredClone(original);

    copy.address.city = "Paris";

    console.log(copy.address.city);
    console.log(original.address.city);
    
    console.log(original === copy);
    console.log(original.address === copy.address);
    
    
}

/* 
primitive values:
1. string
2. number
3. boolean
4. null
5. undefined
6. bigInt
7. symbol
*/

/*
reference values:
1. object
2. array
3. function
*/

//They apply to nested reference values in general, including objects and arrays (and functions are also reference values, though structuredClone() cannot clone functions).

//... means spread syntax
{
    // const copy = {...original};

    //take all the properties from original and put them into this new object
}

//shallow copy
{
    //create a new empty object {}, then copy the properties of original into it.

    const original = {
        name: "Barbie",
        age: 23
    };
    const copy = Object.assign({}, original);

    console.log(original === copy);
    
    
    
}

//deep copy 
{
    //create a completely new copy of original, including all the objects/array and nested inside it.

    const original = {
        name: "Jungkook",
        address: {
            city: "New york"
        }
    };

    const copy = structuredClone(original);
    console.log(copy);

    console.log(original === copy);
    console.log(original.address === copy.address);
    
    copy.address.city = "Dubai";

    console.log(copy.address.city);
    console.log(original.address.city);    
}

//Object.assign() - takes properties from one object and puts them into another object

//const copy = {...original}; - 
// take the properties from original and spread them into this new object

//structuredClone() - is a bulit-in JS function that creates a deep clone of many kinds of data

//{ ...original }             → shallow copy
//Object.assign({}, original) → shallow copy
//structuredClone(original)   → deep copy