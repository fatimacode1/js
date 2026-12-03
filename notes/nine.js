//9 - modern array methods & ES6 features

//1. print all nums
{
  let nums = [10, 20, 30, 40];
  nums.forEach((num) => {
    console.log(num);
  });
}

//2. add price symbol
{
  let prices = [99, 149, 299];
  prices.forEach((price) => {
    console.log(`$${price}`);
  });
}

//3. print with index
{
  let fruits = ["Apple", "Banana", "Mango"];
  fruits.forEach((fruit, index) => {
    console.log(`${index + 1}. ${fruit}`);
  });
}

//4. calculate total in forEach
{
  let scores = [85, 90, 78, 92];
  let total = 0;
  scores.forEach((score) => {
    total += score;
  });
  console.log(`Total: ${total}`);
}

//5. modify external array
{
  let names = ["alice", "bob", "charlie"];
  let captilzedName = [];
  names.forEach((name) => {
    captilzedName.push(name.toUpperCase());
  });
  console.log(captilzedName);
}

//map

/* 
let newArray = array.map((element) => {
    return transformedElement;
    });
*/

//1. double all numbers
{
  let nums = [1, 2, 3, 4];
  let doubled = nums.map((num) => num * 2);
  console.log(doubled);
  console.log(nums);
}

//2. convert to uppercase
{
  let names = ["alice", "bob", "charlie"];
  let upperCase = names.map((name) => name.toUpperCase());
  console.log(upperCase);
  console.log(names);
}

//3. extract properties from objects
{
  let students = [
    { name: "John", age: 20 },
    { name: "Sarah", age: 22 },
    { name: "Mike", age: 21 },
  ];

  let StudentNames = students.map((student) => student.name);
  console.log(StudentNames);
}

//4. add sales tax
{
  let prices = [100, 200, 150];
  let pricesWithTax = prices.map((price) => price * 1.18);
  console.log(pricesWithTax);
}

//5. create HTML elements
{
  let items = ["Home", "About", "Contact"];
  let menuItems = items.map((item) => `<li>${item}</li>`);
  console.log(menuItems);
}

//filter

/*
let newArray = array.filter((element) => {
    return condition; //true or false
    });
*/

//1. get even numbers
{
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  let evens = nums.filter((num) => num % 2 === 0);
  console.log(evens);
}

//2. get passing grades
{
  let grades = [45, 78, 89, 34, 92, 56];
  let passing = grades.filter((grade) => grade >= 50);
  console.log(passing);
}

//3. filter by string length
{
  let words = ["hi", "hello", "bye", "goodbye"];
  let longWords = words.filter((word) => word.length > 3);
  console.log(longWords);
}

//4. filter adults
{
  let people = [
    { name: "John", age: 20 },
    { name: "Sarah", age: 22 },
    { name: "Mike", age: 21 },
  ];

  let adults = people.filter((person) => person.age >= 18);
  console.log(adults);
}

//5. remove specific items
{
  let cart = ["apple", "banana", "apple", "mango", "apple"];
  let withoutApples = cart.filter((item) => item !== "apple");
  console.log(withoutApples);
}

//some and every

//1. check all are adults
{
  let ages = [20, 25, 18, 30];
  let allAdults = ages.every((age) => age >= 18);
  console.log(allAdults);
}

//2. check in any teenager exists
{
  let ages = [20, 25, 17, 30];
  let hasTeenager = ages.some((age) => age < 18);
  console.log(hasTeenager);
}

//3. validate form fields
{
  let formFields = ["John", "john@email.com", "password123"];
  let allField = formFields.every((field) => field.length > 0);
  console.log(allField);
}

//4.check if any negative number
{
  let numbers = [5, 10, -3, 20];
  let hasNegative = numbers.some((num) => num < 0);
  console.log(hasNegative);
}

//5. check if all prices are affordable
{
  let prices = [50, 75, 120, 30];
  let allAffordable = prices.every((price) => price <= 100);
  console.log(allAffordable);
}

//reduce

/*
let result = array.reduce((accumulator, currentElement) => {
}, initialValue)
*/

//1. sum of all numbers
{
  let numbers = [1, 2, 3, 4, 5];
  let sum = numbers.reduce((total, num) => total + num, 0);
  console.log(sum);
}

//2. find maximum value
{
  let numbers = [45, 78, 12, 89, 34];
  let max = numbers.reduce((maximum, num) => {
    return num > maximum ? num : maximum;
  }, numbers[0]);
  console.log(max);
}

//3. count occurrences
{
  let fruits = ["apple", "banana", "apple", "mango", "apple"];
  let count = fruits.reduce((counter, fruit) => {
    counter[fruit] = (counter[fruit] || 0) + 1;
    return counter;
  }, {});
  console.log(count);
}

//4. calculate total price
{
  let cart = [
    { item: "Shirt", price: 500 },
    { item: "Shoes", price: 1200 },
    { item: "Hat", price: 300 },
  ];
  let total = cart.reduce((sum, product) => sum + product.price, 0);
  console.log(total);
}

//5. flatten nested arrays
{
  let nested = [
    [1, 2],
    [3, 4],
    [5, 6],
  ];
  let flat = nested.reduce((acc, arr) => acc.concat(arr), []);
  console.log(flat);
}

//default parameters

/* 
function functionName(param1 = defaultValue, param2 = defaultValue2) {
 //function body
}
*/

//1. simple greeting
{
  function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
  }
  greet("Alice");
  greet();
}

//2. calculate the default rate
{
  function calculateTax(amount, taxRate = 0.18) {
    return amount * taxRate;
  }
  console.log(calculateTax(1000));
  console.log(calculateTax(1000, 0.1));
}

//3. create user profile
{
  function createProfile(name, age = 18, country = "India") {
    return { name, age, country };
  }
  console.log(createProfile("Raj"));

  console.log(createProfile("Priya", 25, "USA"));
}

//4. power function
{
  function power(base, exponent = 2) {
    return base ** exponent;
  }
  console.log(power(5));
  console.log(power(5, 3));
}

//5. array operations
{
  function getSlice(arr, start = 0, end = arr.length) {
    return arr.slice(start, end);
  }
  let numbers = [1, 2, 3, 4, 5];
  console.log(getSlice(numbers));
  console.log(getSlice(numbers, 2));
  console.log(getSlice(numbers, 1, 3));
}

//spread operator
/* 
let newArray = [...oldArray];
let newObject = {...oldObject};
*/

//1. copy and array
{
  let original = [1, 2, 3];
  let copy = [...original];
  console.log(copy);
  copy.push(4);
  console.log(original);
  console.log(copy);
}

//2. merge arrays
{
  let fruits = ["apple", "banana"];
  let vegetables = ["carrot", "potato"];
  let food = [...fruits, ...vegetables];
  console.log(food);
}

//3. add elements while copying
{
  let numbers = [2, 3, 4];
  let moreNumbers = [1, ...numbers, 5, 6];
  console.log(moreNumbers);
  console.log(numbers);
}

//4. copy and update object
{
  let user = {
    name: "Tony Stark",
    email: "tony@stark.com",
  };

  let updatedUser = {
    ...user,
    city: "New York",
    email: "ironman@stark.com", //overwrite
  };

  console.log(updatedUser);
  console.log(user);
}

//5. convert string to array
{
  let name = "HELLO";
  let letters = [...name];
  console.log(letters);
}

//rest operator
/* 
function functionName(...restParams) {
//restParams is an array
}
*/

//1. sum any numbers of arguments
{
  function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
  }
  console.log(sum(1, 2, 3));
  console.log(sum(5, 10, 15, 20));
  console.log(sum(100));
}

//2.  first and rest
{
  function announce(first, ...others) {
    console.log(`Winner: ${first}`);
    console.log(`Others: ${others.join(", ")}`);
  }
  announce("Alice", "Bob", "Charlie", "David");
}

//3. combine with regular parameters
{
  function createTeam(captain, viceCaptain, ...players) {
    return {
      captain,
      viceCaptain,
      players,
    };
  }
  let team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
  console.log(team);
}

//4. find maximum
{
  function findMax(...nums) {
    return Math.max(...nums);
  }

  console.log(findMax(45, 78, 23, 89, 34));
}

//5. multiply all numbers
{
  function multiply(multiplier, ...numbers) {
    return numbers.map((num) => num * multiplier);
  }
  console.log(multiply(2, 1, 2, 3, 4));
  console.log(multiply(10, 5, 6, 7));
}

//visual example
{
  //spread - expands
  let arr = [1, 2, 3];
  console.log(...arr); //1 2 3

  //rest - collects
  function collect(...items) {
    console.log(items); //[1, 2, 3]
  }
  collect(1, 2, 3);
}

//array destructuring
/*
let [variable1, variable2, ...] = array;
*/
/* let [first, ...rest] = array */
//1. basic destructuring
{
  let colors = ["red", "green", "blue"];
  let [first, second, third] = colors;
  console.log(first);
  console.log(second);
  console.log(third);
}

//2. skip elements
{
  let numbers = [1, 2, 3, 4, 5];
  let [first, , third, , fifth] = numbers;
  console.log(first);
  console.log(third);
  console.log(fifth);
}

//3. swap variables
{
  let a = 10;
  let b = 20;

  [a, b] = [b, a];

  console.log(a);
  console.log(b);
}

//4. with default values
{
  let [a = 5, b = 10] = [1];
  console.log(a);
  console.log(b);
}

//5. get first and rest
{
  let scores = [95, 87, 92, 78, 85];
  let [highest, ...remaining] = scores;
  console.log(highest);
  console.log(remaining);
}

//object destructuring

/* 
let {propety1, property2} = object;
let {property: newName} = object //renaming
*/

//1. basic object destructuring
{
  let student = {
    name: "Rahul",
    age: 20,
    grade: "A",
  };
  let { name, age, grade } = student;
  console.log(name);
  console.log(age);
  console.log(grade);
}

//2. renaming variables
{
  let user = {
    username: "karan123",
    email: "karan@example.com",
  };

  let { username: id, email: mail } = user;
  console.log(id);
  console.log(mail);
}

//3. with default values
{
  let settings = {
    theme: "dark",
  };
  let { theme, language = "English" } = settings;

  console.log(theme);
  console.log(language);
}

//4. nested destructuring
{
  let person = {
    name: "John",
    address: {
      city: "Mumbai",
      pin: 400001,
    },
  };

  let {
    name,
    address: { city, pin },
  } = person;
  console.log(name);
  console.log(city);
  console.log(pin);
}

//5. function parameters
{
  function displayUser({ name, age, country = "India" }) {
    console.log(`${name} is ${age} years old from ${country}`);
  }

  displayUser({ name: "Priya", age: 22 });

  displayUser({ name: "Tom", age: 25, country: "USA" });
}
////////////////////////////////////////////

//9.1

/* 
array.forEach((element, index, array) => {
    //code to execute for each element
    });
*/

//1. print all elements
{
  let fruits = ["apple", "orange", "mango", "banana"];
  fruits.forEach((fruit) => console.log(fruit));
}

//2. print with index
{
  let colors = ["red", "blue", "green", "yellow"];
  colors.forEach((color, index) => console.log(index, color));
}

//3. calculate sum using external variable
{
  let nums = [10, 20, 30, 40, 50];
  let sum = 0;
  nums.forEach((nums) => {
    sum += nums;
  });
  console.log(sum);
}

//4. add formatted price
{
  let prices = [99, 149, 299, 499];
  prices.forEach((price) => console.log(`$${price}.00`));
}

//5. push to another array
{
  let names = ["alice", "bob", "charlie"];
  let upperNames = [];
  names.forEach((name) => {
    upperNames.push(name.toUpperCase());
  });

  console.log(upperNames);
}

//6. print multiplication table
{
  let numbers = [1, 2, 3, 4, 5];
  numbers.forEach((num) => {
    console.log(`5 x ${num} = ${5 * num}`);
  });
}

//7. working with objects
{
  let students = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 },
    { name: "Arjun", age: 19 },
  ];
  students.forEach((student) =>
    console.log(`${student.name} is ${student.age} years old`),
  );
}

//8. checking conditions
{
  let scores = [85, 92, 78, 45, 90];
  scores.forEach((score) => {
    if (score >= 80) {
      console.log(`${score} - Excellent!`);
    } else {
      console.log(`${score} - Keep trying!`);
    }
  });
}

//map

/*
let newArray = array.map((element, index, array) => {
    return transformedElement;
    */

//1. double all numbers
{
  let numbers = [1, 2, 3, 4, 5];
  let doubled = numbers.map((num) => num * 2);
  console.log(doubled);
  console.log(numbers);
}

//2. convert to uppercase
{
  let names = ["alice", "bob", "charlie"];
  let upperNames = names.map((name) => name.toUpperCase());
  console.log(upperNames);
}

//3. square all numbers
{
  let nums = [2, 3, 4, 5];
  let squares = nums.map((num) => num ** 2);
  console.log(squares);
}

//4. extract object properties
{
  let students = [
    { name: "John", marks: 85 },
    { name: "Sarah", marks: 92 },
    { name: "Mike", marks: 78 },
  ];

  let names = students.map((student) => student.name);
  console.log(names);
}

//5. add gst to prices
{
  let prices = [100, 200, 150, 300];
  let pricesWithGST = prices.map((price) => price * 1.18);
  console.log(pricesWithGST);
}

//6. create full names
{
  let firstNames = ["Raj", "Priya", "Amit"];
  let lastNames = ["Sharma", "Patel", "Kumar"];
  let fullNames = firstNames.map((firstName, index) => {
    return `${firstName} ${lastNames[index]}`;
  });
  console.log(fullNames);
}

//7. formal as currency
{
  let amounts = [100, 250, 500, 1000];
  let formatted = amounts.map((amount) => `$${amount}.00`);
  console.log(formatted);
}

//8. create html elements
{
  let items = ["Home", "About", "Services", "Contact"];
  let menuItems = items.map((item) => `<li>${item}</li>`);
  console.log(menuItems);
}

//9. temperature conversion
{
  let celsius = [0, 10, 20, 30, 40];
  let fahrenheit = celsius.map((temp) => (temp * 9) / 5 + 32);
  console.log(fahrenheit);
}

//10. add index to items
{
  let fruits = ["Apple", "Banana", "Mango"];
  let numberedList = fruits.map((fruit, index) => `${index + 1}, ${fruit}`);
  console.log(numberedList);
}

//filter
/* 
let newArray = array.filter((element,index,  array) => {
    return condition
    });
*/

//1. get even numbers
{
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  let evens = nums.filter((num) => num % 2 === 0);
  console.log(evens);
}

//2. get odd numbers
{
  let nums = [15, 22, 31, 44, 57, 60];
  let odds = nums.filter((num) => num % 2 !== 0);
  console.log(odds);
}

//3. get passing grades
{
  let grades = [45, 78, 34, 92, 56, 67];
  let passing = grades.filter((grade) => grade >= 50);
  console.log(passing);
}

//4. filter by string length
{
  let words = ["hi", "hello", "bye", "goodbye", "hey"];
  let longWords = words.filter((word) => word.length > 3);
  console.log(longWords);
}

//5. get adults only
{
  let people = [
    { name: "John", age: 17 },
    { name: "Sarah", age: 22 },
    { name: "Mike", age: 15 },
    { name: "Emma", age: 25 },
    { name: "Tom", age: 16 },
  ];

  let adults = people.filter((person) => person.age >= 18);
  console.log(adults);
}

//6. get names starting with "A"
{
  let names = ["Alice", "Bob", "Andrew", "Charlie", "Amanda"];
  let aNames = names.filter((name) => name[0] === "A");
  console.log(aNames);
}

//7. filter affordable items
{
  let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 15000 },
  ];

  let affordable = products.filter((product) => product.price <= 2000);
  console.log(affordable);
}

//8. remove specific items
{
  let cart = ["apple", "banana", "apple", "mango", "apple", "orange"];
  let withoutApples = cart.filter((item) => item !== "apple");
  console.log(withoutApples);
}

//9. get positive numbers
{
  let numbers = [5, -3, 8, -1, 0, 12, -7, 4];
  let positives = numbers.filter((num) => num > 0);
  console.log(positives);
}

//10. get completed tasks
{
  let tasks = [
    { task: "Buy milk", done: true },
    { task: "Clean room", done: false },
    { task: "Study", done: true },
    { task: "Exercise", done: false },
  ];

  let completed = tasks.filter((item) => item.done === true);
  console.log(completed);
}

//some and every methods

/*

let result = array.every((element) => {
    return condition;
    });
*/

//1. check if all are adults
{
  let ages = [20, 25, 18, 30, 22];
  let allAdults = ages.every((age) => age >= 18);
  console.log(allAdults);
}

//2. check if all failed
{
  let ages = [20, 25, 17, 30, 22];
  let allAdults = ages.every((age) => age >= 18);
  console.log(allAdults);
}

//3. check if all numbers are positive
{
  let numbers = [5, 10, 15, 20];
  let allPositive = numbers.every((num) => num > 0);
  console.log(allPositive);
}

//4. check if all students passed
{
  let marks = [78, 85, 92, 67, 89];
  let allPassed = marks.every((mark) => mark >= 50);
  console.log(allPassed);
}

//5. check if all products are in stock
{
  let products = [
    { name: "Laptop", inStock: true },
    { name: "Mouse", inStock: true },
    { name: "Keyboard", inStock: false },
  ];

  let allAvailable = products.every((product) => product.inStock === true);
  console.log(allAvailable);
}

//some

/* 
let result = array.some((element) => {
    return condition;
    })
*/

//1. check if any teenager exists
{
  let ages = [20, 25, 17, 30, 22];

  let hasTeenager = ages.some((age) => age < 18);
  console.log(hasTeenager);
}

//2. check if any negative number
{
  let numbers = [5, 10, -3, 20, 15];
  let hasNegative = numbers.some((num) => num < 0);
  console.log(hasNegative);
}

//3. check if any student failed
{
  let marks = [78, 85, 92, 45, 89];
  let anyoneFailed = marks.some((mark) => mark < 50);
  console.log(anyoneFailed);
}

//4. chec if any product is cheap
{
  let prices = [1500, 2000, 450, 3000];

  let hasCheapItem = prices.some((price) => price < 500);
  console.log(hasCheapItem);
}

//5. check if any task is incomplete
{
  let tasks = [
    { task: "Buy milk", done: true },
    { task: "Clean room", done: false },
    { task: "Study", done: true },
  ];

  let hasIncomplete = tasks.some((item) => item.done === false);
  console.log(hasIncomplete);
}

//comparing some and every

//1. age checking
{
  let ages = [20, 25, 18, 30, 22];

  let allAdults = ages.every((age) => age >= 18);
  console.log(allAdults);

  let someAdults = ages.some((age) => age >= 18);
  console.log(someAdults);
}

//2. with one failing case
{
  let ages = [20, 25, 15, 30, 22];

  let allAdults = ages.every((age) => age >= 18);
  console.log(allAdults);

  let someAdults = ages.some((age) => age >= 18);
  console.log(someAdults);
}

//3. numbers check
{
  let numbers = [2, 4, 6, 8, 10];

  let allEven = numbers.every((num) => num % 2 === 0);
  console.log(allEven);

  let someEven = numbers.some((num) => num % 2 == 0);
  console.log(someEven);
}

//4. empty cart scenario
{
  let prices = [150, 200, 300];

  let allAffordable = prices.every((price) => price <= 100);
  console.log(allAffordable);

  let someAffordable = prices.some((price) => price <= 100);
  console.log(someAffordable);
}

/////////////////////////////////////////

//9.2

//reduce

/*
let result = array.reduce((accumulator, currentElement) => {
    //return updated accumulator
}, initialValue);
*/

//1. sum of all nums
{
  let nums = [1, 2, 3, 4, 5];
  let sum = nums.reduce((total, num) => {
    return total + num;
  }, 0);
  console.log(sum);
}

//2. product of all numbers
{
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let product = nums.reduce((result, num) => result * num, 1);
  console.log(product);
}

//3. calculate total price
{
  let cart = [
    { item: "Shirt", price: 500 },
    { item: "Shoes", price: 1200 },
    { item: "Hat", price: 300 },
  ];

  let total = cart.reduce((sum, product) => sum + product.price, 0);
  console.log(total);
}

//4. count occurences

{
  let fruits = ["apple", "banana", "apple", "mango", "apple", "banana"];

  let count = fruits.reduce((counter, fruit) => {
    counter[fruit] = (counter[fruit] || 0) + 1;

    return counter;
  }, {});

  console.log(count);
}

//5. flatten nested arrays
{
  let nested = [
    [1, 2],
    [3, 4],
    [5, 6],
  ];
  let flat = nested.reduce((acc, arr) => acc.concat(arr, []));
  console.log(flat);
}

//6. find longest word
{
  let words = ["hi", "hello", "hey", "goodbye"];

  let longest = words.reduce((longest, word) => {
    return word.length > longest.length ? word : longest;
  }, "");

  console.log(longest);
}

//7. group by category
{
  let items = [
    { name: "Apple", type: "fruit" },
    { name: "Carrot", type: "vegetable" },
    { name: "Banana", type: "fruit" },
    { name: "Potato", type: "vegetable" },
  ];

  let grouped = items.reduce((result, item) => {
    if (!result[item.type]) {
      result[item.type] = [];
    }
    result[item.type].push(item.name);
    return result;
  }, {});
  console.log(grouped);
}

//8. calculate average
{
  let scores = [85, 90, 78, 92, 88];
  let sum = scores.reduce((total, score) => total + score, 0);
  let avg = sum / scores.length;
  console.log(avg);
}

//finding maximum in array
//reduce

//1. find maximum number
{
  let numbers = [45, 78, 23, 89, 34, 12];

  let max = numbers.reduce((max, num) => {
    return num > max ? num : max;
  });
  console.log(max);
}

//2. find maximum with initial value
{
  let numbers = [45, 78, 23, 89, 34];

  let max = numbers.reduce((maximumm, num) => {
    return num > maximumm ? num : maximumm;
  }, numbers[0]);
  console.log(max);
}

//3. find minimum number
{
  let numbers = [45, 78, 23, 89, 34, 12];
  let min = numbers.reduce((minimum, num) => {
    return num < minimum ? num : minimum;
  });
  console.log(min);
}

//4. find highest price
{
  let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Monitor", price: 15000 },
  ];

  let maxPrice = products.reduce((max, product) => {
    return product.price > max ? product.price : max;
  }, 0);
  console.log(maxPrice);
}

//5. find student with highest marks
{
  let students = [
    { name: "Rahul", marks: 85 },
    { name: "Priya", marks: 92 },
    { name: "Arjun", marks: 78 },
  ];

  let topper = students.reduce((highest, student) => {
    return student.marks > highest.marks ? student : highest;
  });
  console.log(topper);
}

//default parameters

/* 
function functionName(param1 = defaultValue, param2 = defaultValue2) {
//function body
}
*/

//1. simple greeting
{
  function greet(name = "Guest") {
    console.log(`Hello, ${name}`);
  }
  greet("Alice");
  greet();
}

//2. calculate with tax
{
  function calculateTotal(price, taxRate = 0.18) {
    return price + price * taxRate;
  }
  console.log(calculateTotal(1000));
  console.log(calculateTotal(1000, 0.1));
}

//3. multiply defaults
{
  function createUser(name, age = 18, country = "India") {
    return { name, age, country };
  }
  console.log(createUser("Raj"));

  console.log(createUser("Priya", 25));

  console.log(createUser("Tom", 30, "USA"));
}

//4. power function
{
  function power(base, exponent = 2) {
    return base ** exponent;
  }
  console.log(power(5));
  console.log(power(5, 3));
  console.log(power(2, 4));
}

//5. calculate discount
{
  function applyDiscount(price, discount = 10) {
    return price - (price * discount) / 100;
  }

  console.log(applyDiscount(1000));
  console.log(applyDiscount(1000, 20));
}

//6. array slice with defaults
{
  function getElements(arr, start = 0, end = arr.length) {
    return arr.slice(start, end);
  }

  let numbers = [1, 2, 3, 4, 5];
  console.log(getElements(numbers));
  console.log(getElements(numbers, 2));
  console.log(getElements(numbers, 1, 3));
}

//7. using expression as defaults
{
  function multiply(a, b = a * 2) {
    return a * b;
  }
  console.log(multiply(5));
  console.log(multiply(5, 3));
}

//spread operator

//...iterableObject

//spread with array literals

//1. copy an array
{
  let original = [1, 2, 3, 4];
  let copy = [...original];
  console.log(copy);

  //they're diff arrays
  copy.push(5);
  console.log(original);
  console.log(copy);
}

//2. merge two arrays
{
  let arr1 = [1, 2, 3];
  let arr2 = [4, 5, 6];
  let merged = [...arr1, ...arr2];
  console.log(merged);
}

//3. add elements while copying
{
  let nums = [2, 3, 4];
  let expanded = [1, ...nums, 5, 6];
  console.log(expanded);
}

//4. combine multiple arrays
{
  let fruits = ["apple", "banana"];
  let vegetables = ["carrot", "potato"];
  let dairy = ["milk", "cheese"];
  let groceries = [...fruits, ...vegetables, ...dairy];
  console.log(groceries);
}

//5. spread string into array
{
  let word = "HELLO";
  let letters = [...word];
  console.log(letters);
}

//6. insert in middle
{
  let start = [1, 2];
  let end = [5, 6];
  let middle = [3, 4];

  let complete = [...start, ...middle, ...end];
  console.log(complete);
}

//7. pass array elements as function arguments
{
  function sum(a, b, c) {
    return a + b + c;
  }
  let numbers = [1, 2, 3];
  console.log(sum(...numbers));
}

//8. find max in array
{
  let nums = [45, 78, 23, 89, 34];
  let max = Math.max(...nums);
  console.log(max);
}

//spread with object literals

//1. copy an object
{
  let original = { name: "John", age: 25 };
  let copy = { ...original };
  console.log(copy);

  //they're different objects
  copy.age = 30;
  console.log(original);
  console.log(copy);
}

//2. add new properties
{
  let user = { name: "Alice", age: 22 };
  let updatedUser = { ...user, city: "Mumbai" };
  console.log(updatedUser);
}

//3. override properties
{
  let user = {
    name: "Tony Stark",
    email: "tony@stark.com",
    age: 45,
  };

  let updatedUser = {
    ...user,
    email: "iron@stark.com",
    city: "New York",
  };
  console.log(updatedUser);
}

//4. merge multiple objects
{
  let personal = { name: "Rahul", age: 25 };
  let contact = { email: "rahul@email.com", phone: "9843453950" };
  let address = { city: "Delhi", country: "India" };

  let complete = { ...personal, ...contact, ...address };
  console.log(complete);
}

//5. update nested object (shallow copy issue)
{
  let user = {
    name: "John",
    address: { city: "Mumbai", pin: 400001 },
  };

  let updated = { ...user, name: "Johnny" };
  console.log(updated);
}

//6. add computed propeties
{
  let product = { name: "Laptop", price: 5000 };
  let withTax = {
    ...product,
    tax: product.price * 0.18,
    total: product.price * 1.18,
  };
  console.log(withTax);
}

//rest operator

/*
function functionName(...restParams) {
//restParams is an array containing all arguments
// */

//1. collect all arguments
{
  function sum(...nums) {
    return nums.reduce((total, num) => total + num, 0);
  }
  console.log(sum(1, 2, 3));
  console.log(sum(5, 10, 15, 20));
  console.log(100, 200, 300, 400);
}

//2. first and rest
{
    function announce(winner, ...others) {
        console.log(`Winner: ${winner}`);
        console.log(`Runners-up: ${others.join(", ")}`);
    }
announce("Alice", "Bob", "Charlie", "Daivd");
}

//3. multiple fixed parameters + rest
{
    function createTeam(captain, viceCaptain, ...players) {
        return {
            captain,
            viceCaptain,
            players
        };
    }

    let team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
    console.log(team);
    
}

//4. calculate avg
{
    function avg(...nums) {
        let sum = nums.reduce((total, num) => total + num, 0);
        return sum / nums.length;
    }

    console.log(avg(10, 20, 30));
    console.log(avg(85, 90, 78, 92));   
}

//5. filter and collect
{
    function getEvens(...nums) {
        return nums.filter(num => num % 2 === 0);
    }
    console.log(getEvens(1, 2, 3, 4, 5, 6, 7, 8));
    
}

//6. multiply all by a factor
{
    function multiplyAll(factor, ...nums) {
        return nums.map(num => num * factor);
    }
    console.log(multiplyAll(2, 1, 2, 3, 4));
    console.log(multiplyAll(10, 5, 6, 7));   
}

//7. combine first, last, and middle
{
    function describePodium(first, second, ...others) {
        console.log(`Gold: ${first}`);
        console.log(`Silver: ${second}`);
        console.log(`Others: ${others.join(", ")}`);     
    }
describePodium("India", "Australia", "England", "Pakistan", "South Africa");
}

{
    //spread - expands array into individual elements
    let arr = [1, 2, 3];
    console.log(...arr);

    function collect(...items) {
        console.log(items);      
    }
    collect(1, 2, 3);   
}

//array destructuring

//let [var1, var2, ...] = array;

//1. basic destructuring
{
let colors = ["red", "green", "blue"];
let [first, second, third] = colors;
console.log(first);
console.log(second);
console.log(third);
}

//2. partial destructuring
{
  let nums = [1, 2, 3, 4, 5];
  let [first, second] = nums;
  console.log(first);
  console.log(second); 
}

//3. skip elements
{
  let nums = [10, 20, 30, 40, 50];
  let [first, , third, , fifth] = nums;
console.log(first);
console.log(third);
console.log(fifth);
}

//4. swap variables
{
  let a = 5;
  let b = 10;
  [a, b] = [b, a];
  console.log(a);
  console.log(b); 
}

//5. with default values
{
  let [ a = 1, b = 2, c = 3] = [10, 20];
  console.log(a);
  console.log(b);
  console.log(c); 
}

//6. rest in destructuring
{
  let nums = [1, 2, 3, 4, 5];
  let [first, ...rest] = nums;
  console.log(first);
console.log(rest);
}

//7. nested array destructuring
{
  let data = [1, [2, 3], 4];
  let [a, [b, c], d] = data;
  console.log(a);
  console.log(b);
  console.log(c);
  console.log(d);  
}

//8. function return destructuring
{
  function getScores() {
    return [95, 87, 92];
  }
  let [highest, middle, lowest] = getScores();
  console.log(highest);
  console.log(middle);
  console.log(lowest);
}

//object destructuring

/*
let {property1, property2} = object;
let { property: newName } = object; //rename

//1. basic object destructuring
*/
{

  let student = {
    name: "Rahul",
    age: 20,
    grade: "A"
  };

  let {name, age, grade} = student;
  console.log(name);
  console.log(age);
  console.log(grade);
}

//2. order doesn't matter
{
  let user = {name: "Alice", age: 25, city: "Mumbai"};

    let {city, name, age} = user;
    console.log(name);
    console.log(age);
    console.log(city); 
}

//3. renaming variables
{
  let user = {
    username: "karan123",
    email: "karan@email.com"
  };

  let {username: id, email: mail} = user;
  console.log(id);
  console.log(mail);
}

//4. default values
{
  let settings = {theme: "dark"}
  let {theme, language = "English", notification = true} = settings;
  console.log(theme);
  console.log(language);
  console.log(notification);  
}

//5. renaming + default values
{
  let product = {name: "Laptop", price: 50000};
  let {name: productName, price, discount = 0} = product;
  console.log(productName);
  console.log(price);
  console.log(discount);
}

//6. nested object destructuring
{
  let person = {
    name: "John",
    address: {
      city: "Mumbai",
      pin: 400001,
      country: "India"
    }
  };

  let {name, address: {city, pin}} = person;
  console.log(name);
  console.log(city);
  console.log(pin); 
}

//7. function parameter destructuring
{
  function displayUser({name, age, city = "Unknown"}) {
    console.log(`${name} is ${age} years old and lives in ${city}`);
    
  }
  displayUser({name: "Priya", age: 22, city: "Delhi"});

  displayUser({name: "Tom", age: 25});
}


//8. rest with object destructuring
{
  let user = {
    name: "Alice",
    age: 25,
    email: "alice@email.com",
    phone: "9848353252",
    city: "Mumbai"
  };

  let {name, age, ...otherDetails} = user;
  console.log(name);
  console.log(age);
  console.log(otherDetails);
}

//9. destructuring in loops
{
  let students = [
    {name: "Rahul", marks: 85},
    {name: "Priya", marks: 92},
    {name: "Arjun", marks: 78}
  ];

  students.forEach(({name, marks}) => {
    console.log(`${name} scored ${marks}`);
  });

}

//10. API response destructuring
{
  let apiResponse = {
    status: "success",
    data: {
      user: "john_doe",
      posts: 150,
      followers: 1200
    },
    timestamp: "2026-10-27"
  };

  let {
    status,
    data: {
      user,
      followers
    },
    timestamp
  } = apiResponse;
  console.log(status);
  console.log(user);
  console.log(followers);
  console.log(timestamp);
}
