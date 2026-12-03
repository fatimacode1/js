// //1. student object
// {
//     const student = {
//         name: "Alex",
//         eng: 95,
//         math: 93,
//         phy: 97,
//         getAvg() {
//             let avg = (this.eng + this.math + this.phy) / 3;
//             console.log(`${this.name} got avg marks = ${avg}`);
            
//         }
//     };

//     student.getAvg();
// }

// //2. bank account
// {
//     const account = {
//         holder: "Sarah",
//         balance: 5000,
//         deposit(amount) {
//             this.balance += amount;
//             console.log(`${this.holder} deposited $${amount}. New balance: $${this.balance}`);
            
//         }
//     };

//     account.deposit(500);
// }

// //3. shopping cart
// {
//     const cart = {
//         items: ["apple", "banana"],
//         total: 2,
//         addItem(item) {
//             this.items.push(item);
//             this.total = this.items.length;
//             console.log(`Added ${item}.  Total items: ${this.total}`);
//         }
//     };

//     cart.addItem("Orange");
// }

// //exception handling: try & catch

// /*
// try {
// } catch (error) {
// }
// */

// //1. handling missing variables
// {
// console.log("Program starts");

// try {
//     console.log(undefinedVariable);
    
// } catch (error) {
//     console.log("Caught and error: Variable not found");
    
// }
// console.log("Program continues");
// }

// //2. division error
// {
//     function divide(a, b) {
//         try {
//             if (b === 0) {
//                 throw "Cannot divide by zero!";
//             }
//             return a / b;
//         } catch (err) {
//             console.log("Error", err);
//             return null;
//         }
//     }

//     console.log(divide(10, 2));
//     console.log(divide(10, 0));
    
    
// }

// //throw value;

// //throw statement is used to create an error and stop the normal execution of the code, transferring control to an error handler if one is available. 


// //throw "cannot divide by zero"; - a string
// //throw new error("cannot divide by zero"); - an error object


// {
//     function divide(a, b) {
//         try {
//             if (b === 0) {
//                 throw new Error("cannot divide by zero");
//             }
//             return a / b;
//         } catch (err) {
//             console.log("Error:", err.message);
//             return null;
            
//         }
//     }
//     console.log(divide(10, 0));
    
// }

// //new Error("message");

// //3. user input validation
// {
//     function validateAge(age) {
//         try {
//             if (age < 0) {
//                 throw new Error("Age cannot be negative!");
//             }
//             if (age > 150) {
//                 throw new Error("Age seems unrealistc!")
//             }
//             console.log(`Valid age: ${age}`);
            
//         } catch (err) {
//             console.log(`Validation Error: ${err.message}`);
            
//         }
//     }

//     validateAge(25);
//     validateAge(-5);
//     validateAge(200);
// }

// {
//     function validateAge(age) {
//         try {
//             if (age < 0) {
//                 throw "Age cannot be negative";
//             }
//             if (age > 150) {
//                 throw "Age seems unrealistic";
//             }
//             console.log("Valid age:", age);
            
//         } catch (err) {
//             console.log("Validation Error:", err);
            
//         }
//     }

//     validateAge(25);
//     validateAge(-5);
//     validateAge(200);
// }

// //stack trace shows the sequence of function calls that led to an error, helping you figure out where and how the error happened.

// //arrow functions 

// //traditional functions
// {
//     const sum = function(a, b) {
//         return a + b;
//     }
// }

// //arrow functions
// {
//     const sum = (a, b) => {
//         return a + b;
        
//     };
// }

// //implicit return
// {
//     const sum = (a, b) => a + b;
// }

// //1. basic arrow functions
// {
//     const greet = (name) => {
//         return `Hello, ${name}!`;
//     };

//     console.log(greet("John"));
    
// }

// //2. implicit return
// {
//     const square =(num) => num * num;

//     console.log(square(5));
//     console.log(square(10));
// }

// //3. single parameter (no parentheses needed)
// {
//     const double = num => num * 2;

//     console.log(double(7));
    
// }

// //4. multiple statements
// {
//     const calculateTotal = (price, tax) => {
//         let total = price + (price * tax);
//         return total;
//     };

//     console.log(calculateTotal(100, 0.1));
    
// }

// //5. array methods with arrow functions
// {

//     //map() - transform every element in an array and return a new array

//     let numbers = [1, 2, 3, 4, 5];

//     let doubled = numbers.map(num => num * 2);
//     console.log(doubled);

// //filter() = select elements that statisfy a condition and return a new arry

//     let events = numbers.filter(num => num % 2 === 0);
//     console.log(events);

//     //another example

//     const products = [
//         {name: "Laptop", price: true},
//         {name: "Mouse", price: false},
//         {name: "Keyboard", price: true}
//     ];

//     const availableProducts = products.filter(product => product.inStock);
//     console.log(availableProducts);
    
//     //reduce() - combine all elements in an array into a single result


//     const nums = [10, 20, 30, 40, 50];

//     const total = nums.reduce((sum, num) => {
//         return sum + num;
//     }, 0);

//     console.log(total);
//      //shift + alt + arrow key
//     //ctrl + shift + L
//     const cart = [
//    {name: "Laptop", price: 500},
//         {name: "Mouse", price: 1500},
//         {name: "Keyboard", price: 2000}
//     ];

//     const t = cart.reduce((sum, item) => {
//         return sum + item.price;
//     }, 0);
//     console.log(t);
    

// }

// /*
// SYNTAX
// map():

// array.map((element) => {
//     return newValue;
//     });


// filter()

// array.filter((element) => {
//     return condition;
//     });


// reduce()

// array.reduce((accumulator, element) => {
//     return updatedAccumulator;
//     }, initialValue);


//     //map = change
//     //filter = choose
//     //reduce = combine


//     //accumulator: stores the result so far
// */

// //timing events
// //setTimeout and setInterval

// //setTimeout(callback, timeInMs)

// //1. simple delay
// // {
// //     console.log("Starting....");

// //     setTimeout(() => {
// //         console.log("This appears after 3 seconds");   
// //     }, 3000);

// //     console.log("Continuing....");   
// // }

// //2. delayed greeting
// // {
// //     function greeUser(name) {
// //         setTimeout(() => {
// //             console.log(`Welcome back ${name}!`);
            
// //         }, 2000);
// //     }

// //     greeUser("Alice");
// // }

// //setInterval
// //setInterval(callback, timeInMs)
// // {
// //     let count = 0;

// //     let id = setInterval( () => {
// //         count++;
// //         console.log(`Count: ${count}`);

// //         if (count === 5) {
// //             clearInterval(id);
// //          console.log("Counter stopped!");    
// //         }      
// //     }, 1000);
// // }

// //4. clock display
// // {
// //     let secs = 0;

// //     setInterval(() => {
// //         secs++;
// //         console.log(`Elabsed time: ${secs} seconds`);
        
// //     }, 1000);
// // }

//5. stopping an interval
// {
//     let intervalid = setInterval(() => {
//         console.log("Repeating message....");
        
//     }, 2000);

// console.log("Interval started!");

//     //stop it after 10 seconds

//     setTimeout(() =>{
//         clearInterval(intervalid);
//         console.log("Interval stopped!");
        
//     }, 10000);
// }

//this
//regular function - this refers to the object that called the function
//arrow function - this refers to the parent scope where the function was defined

//arrow functions inherit this from their parent scope. they don't have their own this

//1. problem with regular functions
// {
//     const student = {
//         name: "Alex",
//         marks: 95,

//         getName: function() {
//             return this.name;
//         },

//         getMarks: () => {
//             return this.marks;
//         }
//     };

//     console.log(student.getName());
//     console.log(student.getMarks());   
// }

//2. arrow functions in callbacks
// {
//     const user = {
//         name: "Sarah",
//         greet: function() {
//             //regular functio loses this in setTimeout
//             setTimeout(function() {
//                 console.log(`Hello ${this.name}`);
                
//             }, 1000);
//         }
//     };

//     user.greet();
// }

//3. solution with arrow function
// {
//     const user = {
//         name: "Sarah",
//         greet: function() {
//             //arrow function keeps this from parent
//             setTimeout(() => {
//                 console.log(`Hello ${this.name}`);
                
//             }, 1000);
//         }
//     };

//     user.greet();
// }

//4. practical use case
// {
//     const counter = {
//         count: 0,
//         start: function() {
//             setInterval(() => {
//                 this.count++;
//                 console.log(this.count);
                
//             }, 1000);
//         }
//     };

//     counter.start();
// }

//5. when NOT to use arrow functions
{
    const calculator = {
        value: 0, 

        //don't use arrow function for object methods
        add: (num) => {
            this.value += num;
        },

        //do use regular function for object methods
        sub: function(num) {
            this.value -= num;
        }
    };
    // calculator.add(2);
    calculator.sub(4);

    console.log(calculator.value);
    console.log(calculator.value);
    
    
    
    //shorthand
    
    const cal = {
        value: 0,

        add(num) {
           return this.value += num;
        },
        
        sub(num) {
           return this.value -= num;
        }
    };

console.log(cal.add(2));
console.log(cal.sub(1));
}