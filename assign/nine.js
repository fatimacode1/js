//1
{
  let products = ["pen", "eraser", "sharpener", "scale", "pencil"];

  products.forEach((product) => console.log(`Available: ${product}`));

  console.log(products);
}


//2
{
    let nums = [1, 2, 3, 4, 5];
  let newArray =  nums.map((num) => num * 10);
    console.log(nums);
    console.log(newArray);
    
    
}

//3
{
    let students = [
        {name: "Hiba", marks: 93},
        {name: "Lubna", marks: 76},
        {name: "Bushra", marks: 45},
        {name: "Asfiya", marks: 54}
    ];

    let toppers = students.filter((student) => student.marks > 75);
    console.log(toppers);
    
}

//4.
{
    let prices = [34, 43, 54, 65, 67, 78, 75];
    let total = prices.reduce((sum, price) => sum + price, 0);
    console.log(total);   
}

//5.
{
let animes1 = ["polar", "ramparts", "darling", "caretaker"];
let animes2 = ["horimiya", "your name", "experienced", "box"];

// let fullAnimeList = animes1.concat(...animes2);
let fullAnimeList = [...animes1, ...animes2];
console.log(fullAnimeList);

}

//6. 
{
    function calculateAvg(name, ...nums) {
let total = nums.reduce((sum, num) => num + sum, 0);
return total / nums.length
    }

    console.log(calculateAvg("Kulsum", 100, 23, 34));
    
}

//7.
{
   let books = {
    title: "Blue Box",
    author: "Kouji Miura",
    year: 2021,
    pages: 200
};

let {title, author: writtenBy} = books;
console.log(title);
console.log(writtenBy);
}
/////////////////////////////////////////

//9.1

//1
{
    let cities = ["Hyderbad", "Mumbai", "Delhi","Bengaluru", "Chennai"];

    let visitCity = cities.forEach((city) => {
        console.log(`I want to visit ${city}`);
        
    });
    
}

//2
{
    let nums = [1, 2, 3, 4, 5];
    let inc100 = nums.map((num) => num + 100);
    console.log(inc100);
    
}

//3
{
    let nums = [1, 2, 3, 4, 5, 6, 7, 8 , 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

    let divisibleBy3 = nums.filter((num) => num % 3 === 0);
    console.log(divisibleBy3);
}

//4
{
    let students = [
        {name: "Kulsum", marks: 73},
        {name: "Hiba", marks: 32},
        {name: "Naila", marks: 98},
        {name: "Nouf", marks: 54},
    ];

    let incGrade = students.map((student) => {

        let grade;
        if (student.marks >= 90) {
            grade = "A";
            
        } else if (student.marks >= 75) {
            grade = "B";
            
        } else if (student.marks >= 50) {
            grade = "C";
            
        } else {
            grade = "F";
            
        }

        return {
            name: student.name,
            marks: student.marks,
            grade: grade
        };
    });
    console.log(incGrade);
    
}

//5
{
    let products = [
        {name: "lipstick", price: 20},
        {name: "poweder", price: 120},
        {name: "blush", price: 40},
        {name: "makeup", price: 560}
    ]

    let buyProducts = products.filter((product) => {
       return product.price >= 500 && product.price <= 2000;
      });
    console.log(buyProducts);
    
}

//6
{
    let nums = [11, 34, 50 , 54, 67];
    let greaterThan10 = nums.every((num) => num > 10);
    console.log(greaterThan10);
    
}

//7
{
    let words = ["hi", "hello", "goodbye", "cya", "later", "zzz"];
    let containsZ = words.some((word) => word.includes("z"));
    console.log(containsZ);
}

//8
{
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9,];

let odd = nums.filter((num) => num % 2 !== 0);
console.log(odd);

let squares = odd.map((sq) => sq ** 2);
console.log(squares);


}

//////////////////////////////////////////

//1.
{
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let even = nums.reduce((acc, curr) => {
   return acc + (curr % 2 === 0 ? curr : 0);
}, 0);
console.log(even);

}

//2.
{
    let products = [
        {name: "Faridah", price: 340},
          {name: "Faiza", price: 120},
            {name: "Farhana", price: 440},
              {name: "Farisa", price: 140}
    ];

    let expensive = products.reduce((acc, curr) =>
{
   if (acc.price > curr.price) {
        return acc;
        
    } else {
       return curr;
    }

});
console.log(expensive);
}

//3.
{
    function calculateArea(length, width = length) {
        const area = length * width;
        return area;
    }

    console.log(calculateArea(4, 5));
    console.log(calculateArea(4));
    
    
}

//4.
{
    let fruits = ["apple", "orange", "pineapple", "banana"];
    let vegetables = ["corn", "potato", "cucumber", "carrot"];
    let dairy = ["milk", "yogurt", "paneer", "cheese"];

    let groceries = [...fruits, ...vegetables,...dairy];
    console.log(groceries);
    
}

//5.
{
    let user = {
        name: "Faisal",
        email: "faisal@example.com"
    };

    let fullProfile = {
        ...user,
        age: 22,
        city: "Jeddah",
        country: "KSA"
    };
    console.log(fullProfile);
}

//6.
{
    function findMax(...numbers) {
        let max = numbers.reduce((acc, curr) => {
            if (acc > curr) {
                return acc;
            } else {
                return curr;
            }
        });
        return max;
    }
    console.log(findMax(10, 23, 40, 21, 50));     
}

//7.
{
    let colors = ["red", "blue", "green", "pink", "yellow"];

    let [first, , third, ...color] = colors;
    console.log(first);
    console.log(third);
    console.log(color);   
}

//8. 
{
    let book = {
        title: "The ramparts of ice",
        author: "Kagasawa",
        year: 2022,
        pages: 117
    }

    let {title, author: writtenBy} = book;
    console.log(title);
    console.log(writtenBy);   
}

//9.
{
    let students = [
        {name: "Walid", age: 17 },
        {name: "Khalid", age: 16 },
        {name: "Sultan", age: 19 },
        {name: "Abdullah", age: 18 }
    ]

    let names = students.map((student) =>student.name);
    console.log(names);
     

    let [first, , third ] = names;
    console.log(first);
    console.log(third);   
}

//10.
{
let students = [
    { name: "Walid", age: 17 },
    { name: "Khalid", age: 16 },
    { name: "Sultan", age: 19 },
    { name: "Abdullah", age: 18 }
];

let names = students.map(student => student.name);

let [first, second, ...remaining] = names;

console.log(first);
console.log(second);
console.log(remaining);
}