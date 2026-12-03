//1.
{
  const product = {
    item: "Pen",
    rate: 4,
    price: 270,
    discount: "5% off",
    inStock: true,
  };
  console.log(product);
}

//2.
{
  const profile = {
    username: "opanchu_usagi",
    posts: 195,
    followers: "569K",
    following: 4,
    bio: "Cute relatable bunny",
    isFollow: false,
  };
  console.log(profile);
}

//3.
// {
//     const readlineSync = require("readline-sync");
//     let input = Number(readlineSync.question("Enter a number: "));

//     if (input % 5 === 0)  {
//         console.log("Multiple of 5");

//     } else {
//         console.log("Not a multiple of 5");

//     }
// }

// //4.
// {
//     const readlineSync = require("readline-sync");

//     let grade = Number(readlineSync.question("Enter your score: "));

//     if (grade >= 80 && grade <= 100) {
//         console.log("Grade A");

//     } else if (grade >= 70 && grade <= 79) {
//         console.log("Grade B");

//     } else if (grade >= 60 && grade <= 69) {
//         console.log("Grade C");

//     } else if (grade >= 50 && grade <= 59) {
//         console.log("Grade D");

//     } else if (grade >= 0 && grade <= 49) {
//     console.log("Grade F");

//     }

// }

// {
//     //for loop
//     for (let i = 1; i <= 5; i++) {
//         console.log(i);

//     }

//     //while loop
// let i = 1;
//     while (i <= 5) {
//         console.log(i);
//         i++;

//     }

//     //do while loop

//     do {
//         console.log(i);
//         i++;

//     } while (i <= 5);

//     //for of loop
//     let str = "Hello World!";

//     for ( let char of str) {
//         console.log(char[0]);

//     }

//     //for in loop
//     let obj = {
//         name: "Mariya",
//         age: 14,
//         gender: "female",
//         isPresent: true
//     };

//     for (let key in obj) {
//         console.log(key, obj[key]);

//     }
// }

// //5.
// {
//     for (let i = 0; i <= 100; i+= 2) {
//         console.log(i);

//     }
// }

// //6.
// {

//     const readlineSync = require("readline-sync");

// let magicNum = 4;

// for (let i = 0; i >= 0 ; i++) {

//      let user = Number(readlineSync.question("Guess the magic number: "));

//       if (user === magicNum ) {
//         console.log("Correct");
//         break;
//     } else {
//         console.log("No correct. Keep guessing");

//     }
// }

// }

// {
//    const readlineSync = require("readline-sync");

//     let luckyNum = 7;
//     let userNum = 0;

//     while (userNum != luckyNum) {

//         userNum = Number(readlineSync.question("Guess the lucky number: "));

//         if (userNum === luckyNum) {
//             console.log("Correct");

//         } else {
//             console.log("Incorrect");

//         }
//     }
// }

//7.
// {
//     const readlineSync = require('readline-sync');

//     let user = readlineSync.question("Enter your full name: ");

//     let username = `@${user}${user.length}`;
//     console.log(username);

// }

//8.
{
  let arr = [85, 97, 44, 37, 76, 60];
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  let avg = sum / arr.length;
  console.log(avg);
}

//9.
{
  let arr = [250, 645, 300, 900, 50];

  for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i] - (arr[i] * 0.1);
   
    
  }
   console.log(arr);
}

//10.
{
    let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

    console.log(companies.shift(0));
    console.log(companies.splice(1, 1, "Ola"));
    console.log(companies.push("Amazon"));
   
}

//11.
{
   let v =  function(str) {
    let count = 0;

for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
        count++;
    }   
}

return count;
    };

    console.log(v("hello"));
    
    console.log(v("JavaScript"));
    
}
{
    let vow = (str) => {
        let count = 0;
        for (let char of str.toLowerCase()) {
            if ("aeiou".includes(char)) {
                count++;
            }
        }
        return count;
    }
    console.log(vow("Hello"));
    
}

//practice
{
let fruits = ["apple", "mango", "orange"];

//1.print every element
fruits.forEach((fruit) => {console.log(fruit);

}
);

//2. using the index
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
  
});

//3. perform a calculation for each element
//doesn't create a new array
let nums = [10, 20, 30];

nums.forEach((num) => {
  console.log(num * 2);
  
});

//forEach() doesn't return a new array

let numbers = [1, 2, 3];

let result = numbers.forEach((num) => {
  return num * 2;
});
console.log(result);

//forEach accepts three parameters

let arr = [34, 54, 56, 76, 43];

arr.forEach((num, indx, arr) => {
  console.log(num, indx, arr);
  
})

}

//12.
{
  let nums = [2, 34, 56, 78, 32];
  nums.forEach((num) => {
    console.log(num * 2)
  });

}

//13.
{
  let marks = [90, 29 ,49, 95, 43, 98, 34, 39, 99];
let newarry = marks.filter((num) => num > 90
  );
  console.log(newarry); 
}

//14.
{
  const readlineSync = require("readline-sync");

  let user = Number(readlineSync.question("Enter any number: "));
let nums = [];

for (let i = 0; i < user; i++) {
  nums.push(i);
}

console.log(nums);

let sum = nums.reduce((acc, num) => acc + num, 0);
console.log(`Sum: ${sum}`);

let product = nums.reduce((acc, num) => acc * num, 1);
console.log(`Product: ${product}`);


}