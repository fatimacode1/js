//functions and scopes

{
    function sayHello(){
        console.log(`Hello World!`);
        
    }
    sayHello();
}

//1. simple greeting function

{
    function greet() {
        console.log(`Welcome to JavaScript!`);
        
    }

    greet();
    greet();
}

//2. display a message
{
    function showMessage() {
        console.log(`Learning function is fun!`);
        
    }
    showMessage();
}

//3. multiple actions in one function
{
    function introduction() {
        console.log(`My name is JS`);
        console.log(`I was created in 1995`);
        console.log(`I run in browsers`);
    }

    introduction();
}

//4. function with parameters
{
    function functionName(param1, param2) {
        return param1 + param2;
    }
   console.log(functionName(4, 6));
   
}

//5. personalized greeting 
{
    function greetUser(user) {
        console.log(`Hello, ${user}!`);
        
    }
    greetUser("Alice");
    greetUser("Bob");
}

//6. calculate sum of two numbers
{
    function addNum(a, b){
        let sum = a + b;
        console.log(sum);
    }

    addNum(2, 2);
}


//7. calculate average of three numbers
{
    function calAvg(a, b, c) {
        let avg = (a + b + c) / 3;
        console.log(avg);        
    }
    calAvg(2,3,4);
}

//8. create personalized message 

{
    function createMsg(name, age) {
    console.log(`name: ${name}, age: ${age}`);
 
    } 
    createMsg("Alice", 20);
}

//9. calculate rectangle area
{
    function calculateArea(length, width) {
        let area = length * width;
        console.log(area);
        
    }
    calculateArea(5, 10);
}

//the return keyword
//10. return sum of two numbers

{
function sum(a, b) {
    return a + b;
}
console.log(sum(5, 6));

let result = sum(4, 4);
console.log(result);

}

//11. return product of two numbers
{
    function multiply(x, y) {
        return x * y;
    }
    console.log(multiply(5, 5));
    
}

//12. code after return never runs 
{
    function test() {
        return 10;
        console.log(`This will never print`);
        return 20; //this is also ignored
        
    }

    let value = test();
    console.log(value);
    
}

//13. using return value in calculations
{
    function getPrice() {
        return 50;
    }

    let price = getPrice();
    let tax = price * 0.1;

    let total = price + tax;
    console.log(total);
}

//14. return string
{
    function getGreeting(name) {
        return `Hello, ${name};`
    }

    let message = getGreeting("Alice");
    console.log(message);

    console.log(getGreeting("Bob"));
    
    
}

//understanding scope
//global scope
//function scope
//black scope

//15. basic function scope
{
    function showScore() {
        let score = 100;
        console.log(score);
        
    }
    showScore();

    // console.log(score);
    
}

//16. each function has its own scope
{
    function func1() {
        let x = 10;
        console.log(x);
        
    }

    function func2() {
        let x = 20;
        console.log(x);
        
    }

    func1();
    func2();
}

//17. block scope with if statement
{
    if (true) {
        let temp = 42;
        console.log(temp);
        
    }

    // console.log(temp);
    
}

//18. block scope with loops
{
    for (let i = 0; i < 5; i++) {
        console.log(i);
        
    }
    // console.log(i);
    
}

//19. block scope with curly braces
{
    let secret = "Hidden";
    console.log(secret);
    
}
// console.log(secret);

//lexical scope

//20. inner function accessing outer variables
{
function outer() {
    let x = 5;

    function inner() {
        console.log(x);
        
    }
    inner();
}
outer();
}

//21. multiple levels of nesting
{
    function level1() {
        let a = 10;
        
        function level2() {
            let b = 20;

            function level3() {
                console.log(a);
                console.log(b);
                
                
            }
            level3();
        }
        level2();
    }
    level1();
}

//22. outer cannot access inner variables
{
    function outer() {
        function inner() {
            let x = 10;
            console.log(x);
            
        }
        inner();
        // console.log(x);
        
    }
    outer()
}

//23. using outer parameters in inner function

{
    function greet(name) {
        function createMessage() {
            return `Hello, ${name}`;
        }
       console.log(createMessage());

    }

    greet("Alice");
}

//function expressions

//24. basic function expression
{
    const multiply = function(a, b) {
        return a * b;
    };

    console.log(multiply(4, 5));
    console.log(multiply(10, 3));
    
    
}

//25. function expression with greeting
{
    const sayHi = function(name) {
        console.log(`Hi, ${name}!`);
        
    }
    sayHi("Tom");
}

//26. arrow function 
{
    const square = (num) => {
        return num * num;
    };

    console.log(square(5));
    
}

/* () => {} */

//27. storing different functions
{
    const add = function(a, b) {
        return a + b;
    };

    const subtract = function(a, b) {
        return a - b;
    }

    console.log(add(10, 5));
    console.log(subtract(10, 5));
    
    
} 
//higher order functions

//28. functions accepting another functions
{

    function repeatTask(func, n) {
        for (let i = 0; i < n; i++) {
            func();
        }
    }

    const alertUser = () => {
        console.log("Alert");
        
    };

    repeatTask(alertUser, 3);
}
/* 
function functionName(value, functionParameter) {
return functionParameter(value)

const anotherFunction = (value) => {
    //do something with value
    return something;
    };
}
*/

//29. apply discount to price
{
    function applyDiscount(price, discountFunc) {
        return discountFunc(price);
    }

    const tenPercent = (price) => price * 0.9;

    const twentyPercent = (price) => price * 0.8;

    console.log(applyDiscount(100, tenPercent));
    console.log(applyDiscount(100, twentyPercent)); 
 }

 //30. execute different operations
 {
    function calculate(a, b, operation) {
        return operation(a, b);
    }

    const add = (x, y) => x + y;
    const multiply = (x, y) => x * y;

    console.log(calculate(5, 3, add));
    console.log(calculate(5, 3, multiply));
    
    
 }

 //31. process array elements
 {
    function processArray(arr, processor) {
        for ( let i = 0; i < arr.length; i++) {
            processor(arr[i]);
        }
    }

    const printDouble = (num) => {
        console.log(num * 2);
        
    };

    processArray([1, 2, 3], printDouble)
 }

 //methods


 //32. traditional syntax
 {
    const car = {
        brand: "Tesla",
        start: function() {
            console.log(`Engine on`);
            
        },
        stop: function() {
            console.log(`Engine off`);
            
        }
    };

    car.start();
    car.stop();

 }

 //33. modern shorthand syntax
 {
    const mathTools = {
        add(a, b) {
            return a + b;
        },
        sub(a, b) {
            return a - b;
        }
    };

    console.log(mathTools.add(5, 3));
    console.log(mathTools.sub(10, 4));
    
    
 }

 //34. calculator object
{
    const cal = {
        add(a, b) {
            return a + b;
        },
        multiply(a, b) {
            return a * b;
        }
    };

    console.log(cal.add(10, 5));
    console.log(cal.multiply(4, 7));
    
    
}

//35. person object with methods
{
    const person = {
        name: "Alice",
        greet() {
            console.log(`Hello, I am ${this.name}`);
            
        },
        sayAge(age) {
            console.log(`I am ${age} years old`);
            
        }
    };

    person.greet();
    person.sayAge(25);
}

//this - refers to the object that calls the function, allowing us to access its properties without hardcoding the object's name

{
    const user1 = {
        name: "Bob",
        greet: function() {
            console.log(this.name);
            
        }
    };

    const user2 = {
        name: "Alice",
        greet: user1.greet 

    };

    user1.greet();
    console.log(user2.greet());
}

//36. bank account object
{
    const account = {
        balance: 1000, 
        deposit(amoount) {
            this.balance = this.balance + amoount;
            console.log(`New balance: ${this.balance}`);
            
        },
        withdraw(amount) {
            this.balance = this.balance - amount;
            console.log(`New balance ${this.balance}`);
            
        }
    };

    account.deposit(500);
    account.withdraw(200);
}

//37. string formatting object
{
    const formatter = {
        toUpper(str) {
            return str.toUpperCase();
        },
        toLower(str) {
return str.toLowerCase();
        },
        trim(str) {
            return str.trim();
        }
    };

    console.log(formatter.toUpper("hello"));
    console.log(formatter.toLower("WORLD"));
    console.log(formatter.trim("   spaces  "));    
}

//38. counter object
{
    const counter = {
        count: 0,
increment() {
    this.count++;
    console.log(`Count: ${this.count}`);
    
},
reset() {
    this.count = 0;
    console.log(`Counter reset: ${this.count}`);
    
}
    };

    counter.increment();
    counter.increment();
    counter.reset();
    counter.increment();
    
}