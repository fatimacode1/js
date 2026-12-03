//modern js features
{
  const student = {
    name: "Alice",
    eng: 95,
    math: 93,
    phy: 97,
    getAvg() {
      let avg = (this.eng + this.math + this.phy) / 3;
      console.log(`${this.name} got avg marks = ${avg}`);
    },
  };

  student.getAvg();
}

//try & catch
{
  console.log("Start the program");

  try {
    console.log(undefinedVariable);
    //this variable doesn't exist!
  } catch (err) {
    console.log("An error occured, but we caught it!");
  }
  console.log("End of program");
}

/*

try {
//code that might cause an error
} catch (error) {
 //code that handles the error
 }
*/

//arrow functions
{
  //traditional functions
  const sum = function (a, b) {
    return a + b;
  };

  //arrow functions
  const summ = (a, b) => {
    return a + b;
  };

  //implicit return even shorter
  const mul = (a, b) => a * b;
  console.log(mul(4, 5));

  //automatically returns a * b
}

//setTimeout

/*
setTimeout(callback, timeInMs)

*/

// {
//     console.log("Hi there!");

//     setTimeout(() => {
//         console.log("This prints after 4 seconds");

//     }, 4000) //4000 ms = 4 seconds

//     console.log("Welcome");

// }

//setInterval
/* 
setInterval(callback, timeInMs)

clearInterval(id) to stop it
*/

// {
//     let id = setInterval( () => {
//         console.log("I repeat every 2 seconds");

//     }, 2000);
//     //to stop it use
// clearInterval(id);

// }

//this with arrow functions
{
  const student = {
    name: "Alex",
    marks: 95,

    //regular function: this refers to student
    getName: function () {
      return this.name; //Alex
    },

    //Arrow function: this refers to parent scope
    getMarks: () => {
      return this.marks; //undefined
      //this is NOT student, it's the global scope
    },
  };

  console.log(student.getName());
  console.log(student.getMarks());
}


    var marks = 40;
    
    const x = () => {
        console.log(this.marks);
        console.log(this); 
        console.log(marks);
              
    };
x();

//arrow functions - perfect for callbacks
// {
//     const user = {
//         name: "John",
//         greetLater: function() {
//             //arrow functions keeps this pointing to user
// setTimeout( () => {
//     console.log(`Hello from ${this.name}`);

//     //this.name works correctly
    
// }, 1000)
//         }
//     };

//     user.greetLater();
// }
// {

//    const user = {
//         name: "John",
//         greetLater: function() {
//             //arrow functions keeps this pointing to user
// setTimeout( function() {
//     console.log(`Hello from ${this.name}`);

//     //this.name works correctly
    
// }, 1000)
//         }
//     };

//     user.greetLater();
// }

// {
//     const user = {
//         name: "Barbie",
//         greetLater: function() {
//             return this.name;
//         }
//     };
//     console.log(user.greetLater());
    
// }

{
    // const user = {
    //     name: "Sarah",
    //     greetLater: function() {
    //         setTimeout(() => {
    //             console.log(`Hello from ${this.name} `);
                
    //         }, 1000);
    //     }
    // };

    // user.greetLater();
}
{
    const user = {
        name: "Hiba",
        greetLater: function() {
            setTimeout(function() {
                console.log(`Hello from ${this.name}`);
                
            }, 1000);
        }
    };
}