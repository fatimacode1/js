//modern array methods and es6 features

//array methods overview
/* 
1. forEach
2. map
3. filter
4. some / every
5. reduce
*/

//forEach()
{
    let prices = [10, 20, 30];
    prices.forEach((price) => {
        console.log(`$${price}`);
        
    });
}

//map 
{
    let nums = [1, 2, 3, 4];
    let doubled = nums.map((num) => num * 2);
    console.log(doubled);
    console.log(nums); 
}

//filter
{
    let nums = [2, 4, 1, 5, 6, 2, 7, 8];
    let evens = nums.filter((num) => num % 2 === 0);
    console.log(evens);
    console.log(nums);
    
    
}
//some and every methods
//true or false
{
let ages = [25, 30, 18, 30];
let allAdults = ages.every(age => age >= 18);
console.log(allAdults);

let hasTeenager = ages.some(age => age < 20);
console.log(hasTeenager);
}

//reduce 
{
    let nums = [1, 2, 3, 4];
    let total = nums.reduce((sum, num) => sum + num, 0);
    console.log(total);
    
}

//default parameters
{
    function greet(name = "User") {
        console.log(`Hello, ${name}`);

        
    }

    greet("Alice");
    greet();
}

//spread operator (...)
{
    //spread with arrays
    let arr = [1, 2, 3, 4];
    let newArr = [...arr];
    let combined = [...arr, 5, 6];

    console.log(arr);
    console.log(newArr);
    console.log(combined);
    
    //spread with objects
    let user = { name: "Tony", email: "tony@stark.com"};
    let updated = {...user, city: "New York"};
    
     console.log(user);
     console.log(updated);    
}

//rest operator (...)
//opposite to spread
{
    function sum(...numbers) {
        //numbers is now an array [1, 2, 3, 4]
        return numbers.reduce((total, num) => total + num);
    }

    console.log(sum(1, 2, 3));
    console.log(sum(5, 10, 15, 20));
}

//spread vs rest 
{
    //spread - expands
    let arr = [1, 2, 3, 4];
    console.log(...arr);

    //rest - collects
    function collect(...items) {
        console.log(items);
    }
    collect(1, 2, 3, 4);
    
}

//array destructuring
{
    let podium = ["Gold", "Silver", "Bronze"];
    let [winner, runnerUp] = podium;

    console.log(winner);
    console.log(runnerUp);  
}

//object destructuring
{
    const student = {
        username: "labubu",
        age: 4
    };

    //extract and rename
    const {username: user, age} = student;

    console.log(user);
    console.log(age);
    
    
}

//destructuring + defaults
{
    //array with defaults
    let [a = 5, b = 10] = [1];
    // a = 1, b = 10 (default)

    //Object with defaults
    let { name = "Guest", age = 18} = {name: "Alice"};
//name = "Alice", age = 18 (default)

}

//syntax of array destructuring
// let [var1, var2, var3] = array;

//1. The normal way vs destructuring

//normal way to access array elements
{
    let colors = ["red", "blue", "green", "yellow"];

    let first = colors[0];
    let second = colors[1];
    let third = colors[2];
    let fourth = colors[3];
    

    console.log(first);
    console.log(second);
    console.log(third);
    console.log(fourth);
    
    
    //with array destructuring, u can do the same thing in one line

    let [one, two, three, four ] = colors;

    console.log(one);
    console.log(two);
    console.log(three);
    console.log(four);  

//2. skipping elements

let numbers = [10, 20, 30];
let [f, , t ]= numbers;

console.log(f);
// console.log(s);
console.log(t);

//3. using default values
let colours = ["purple"];

let [fst, scnd = "blue"] = colours;

console.log(fst);
console.log(scnd);

//4. swapping two variables
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a);
console.log(b);

//5. rest syntax (...)

let nums = [10, 20, 30, 40, 50];

let [fstt, ...rest] = nums;

console.log(fstt);
console.log(rest);
}


//spread operator
//expands

//1. combining arrays
{
    let fruits = ["apple", "banana"];
    let vegetables = ["carrot", "potato"];

    let groceries = [...fruits, ...vegetables];

    console.log(groceries);
    
}

//2. copying an array
{
    let numbers = [10, 20 , 30, 40];
    let copy = [...numbers];
    console.log(copy);
    //It creates a new array containing the same elements
}

//rest operator
//collect


//1. array destructuring
{
    let colors = ["red", "blue", "green", "yellow"];
    let [first, second, ...remaining] = colors;

    console.log(first);
    console.log(second);
    console.log(remaining);   
}

//2. function parameters
{
    function addNumbers(...numbers) {
        console.log(numbers);
        
    }
    addNumbers(10, 20, 30, 40);
}

{

    let name = "Fatima";

    function greet() {
        let age = 23;
        console.log(name);
        console.log(age);             
    }

    greet();

    console.log(name);
    // console.log(age);
    
    
}