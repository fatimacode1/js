
// //1.
// {
//     let car = {
//         brand: "ferrari",
//         model: "296 GTB",
//         price: 50000,
//         displayInfo() {
//             return `Brand: ${this.brand}, Model: ${this.model}, Price: $${this.price}`;    
//         },
//         applyDiscount(percentage) {
//          return this.price -= this.price * (percentage/ 100);

//          //this.price = this.price - (this.price * (percentage / 100));
//         }
//     };
//     console.log(car.displayInfo());
//     console.log(car.applyDiscount(10));   
// }

// //2.
// {
//     let student = {
//         name: "John",
//         subjects: [
//             {name: "Math", marks: 85},
//             {name: "Science", marks: 90},
//             {name: "English", marks: 88}
//         ],

//         calculateAverage() {

//             let sum = 0;
//             for (let i = 0; i < this.subjects.length; i++) {
//               sum += this.subjects[i].marks;
//             }

//             return sum / this.subjects.length;
//         },
//         displayReport() {
//             return `${this.name} got ${this.calculateAverage().toFixed(2)}`
//         }

//     };

//     console.log(student.calculateAverage());
//     console.log(student.displayReport());     
// }

// //3. 
// {
//     let safeDivide = function(a, b) {

//      try {   if (b === 0) {
//             throw new Error("cannot divide by zero!");
//         }
//         return a / b;
//     }  catch (err) {
//         console.log("Error: ", err.message);        
//     }
// }

// console.log(safeDivide(5, 4));
// safeDivide(4, 0);
// }

// //4. 
// {
//     let getElement = function(arr, index) {

//         try {
//             if (index < 0) {
//                 throw new Error("Index cannot be negative!")
//             }
//               if (index >= arr.length) {
//                     throw new Error("Index out of bounds!");
//                 }

//             return arr[index];

//         } catch (err) {
// console.log(`Error: ${err.message}`);

//         }
//     }

// console.log(getElement([10, 20, 30], 1));  // 20
// getElement([10, 20, 30], -1);// Error: Index cannot be negative!
// getElement([10, 20, 30], 3)  // Error: Index out of bounds!
// }

// //5.
// {
//   let celsiusToFarenheit = (celsius) => {
//         return (celsius * 9/5) + 32;
//     }

//    let  farenheritToCelsius = (farenheit) => {
//         return (farenheit - 32) * 5/9;
//     }

//     let arr = [0, 10, 20, 30, 40];

//     let temp = (arr) => {
//         return arr.map(celsiusToFarenheit);
//     };

//      let temps = (arr) => {
//         return arr.map(farenheritToCelsius);
//     };
// let farenheitTemps = temp(arr);

// console.log(farenheitTemps);
// console.log(temps(farenheitTemps));    
// }

// //6.
// {
//     let nums = [12, 5, 8, 21, 16, 3, 18, 9];


//   let result = nums.filter( num => num >= 10).map(num => num * num);

//   console.log(result);
  

    
//  }

//  //7. 
// //  {

// //    let count = 10;

// //  let id = setInterval(() => {
// //     count--;
// //     console.log(`Count: ${count}`);


// //     if (count === 0) {
// //         setTimeout(() => {
// //             clearInterval(id);
// //             console.log("Counter stopped!");
            
// //         })
// //     }
// //    }, 1000)

// //    console.log(count);
   
// //  }

// //8. 
// {
//     let animateText = function(text) {
// let index = 1;

// setTimeout(function displayText() {
//     console.log(text.slice(0, index));
//     index++;

//     if (index <= text.length) {
//         setTimeout(displayText, 200);
//     }
    
// }, 200);
//     }

//     animateText("Hello");

// }

//9.
{
  let timer = {
    seconds: 0,
    interValid: null,
    start() {
        this.interValid = setInterval(() => {
        this.seconds++;
        console.log(this.seconds);
        
    }, 1000);
},
    stop() { 
        clearInterval(this.interValid);
        this.interValid = null;
    },
    reset() {
        this.seconds = 0;
        console.log(this.seconds);
        
    }

  };
  timer.reset();
}

//10.
{
    let  person = {
        firstName: "Barbie",
        lastName: "Robertz",
        greet() {
            setTimeout(()  => { console.log(`Hello, ${this.firstName} ${this.lastName}`);
        }, 2000);
        }
    };

    person.greet();
    
}