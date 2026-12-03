//1. 
{
    function printPattern() {
        for (i = 1; i <= 4; i++) {
            let pattern = "";
            for (j = 1; j <= i; j++) {
            pattern += "*";
                
            }
            console.log(pattern);
            
        }
    }

    printPattern();
}
// {
//         for (i = 1; i <= 4; i++) {
//             let pattern = "";
//             for (j = 1; j <= i; j++) {
//                 pattern += "* ";
//                 //pattern = pattern + " * ";
                
//             }
//             console.log(pattern);
            
//         }

//     }

//2.
{
    function studentInfo(name, age, course) {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Course: ${course}`);
    }

    studentInfo("John Doe", 20, "JavaScript");
    
}

//3. 
{
    function multiplyThree(a, b, c) {

        return a * b * c

    }

    console.log(multiplyThree(2, 3, 4));
    console.log(multiplyThree(5, 5, 2));
    
    
}

//4.
{
    function isEligibleToVote(name, age) {

        if (age >= 18) {
            console.log(`${name} is eligible to vote`);
            
        } else if (age < 18) {
            console.log(`${name} is not eligible to vote`); 
            
        }

    }

    isEligibleToVote("Alice", 20);
    isEligibleToVote("Bob", 16);
}

//5.
{
    const findLargest = function(a, b) {
        if (a > b) {
            return a;
            
        } else if (b > a) {
            return b;
            
        }

    }

   let max = findLargest(10, 9);
   console.log(max);
   
}

//6.
{
    let calculateDiscount = function(originalprice, discountPercentage) {

let discountAmount;
 discountAmount = originalprice * discountPercentage / 100;
 let finalPrice = originalprice - discountAmount;
return finalPrice
    }

   let price =  calculateDiscount(100, 10);
   console.log(price);
   
}

//7. 
{
  let x = 10;
  
  function test() {
    let x = 20;
    console.log(x);
    
  }
  test();
  console.log(x);

  //function scope
}

//8.
{
    let result;
    function calculate() {
        result = 100;
    }
   calculate();
   console.log(result);
   

 
    
}

//9. 
{
    let outer = function() {
        let message = "Hello";

        let inner = function() {
            console.log(message);
            
        }
        inner();
    }

    outer();
}

//10.
{
    function parent() {
        let a = 10;

        function child() {
            let b = 20;
            console.log(a + b);
            
        }
        child();
        // console.log(b);
        
    }

    parent();
}
//child can access parent values meanwhile parent cannot access child values

//11.
{
    let divide = function(a, b) {
        return a / b;
    }
    console.log(divide(4, 8));
    

}

//12.
{
    let celsiusToFahrenheit = function(celsius) {
     let fahrenheit = (celsius * 9 / 5) + 32;
     return fahrenheit;
    }
   let x =  celsiusToFahrenheit(25);
   console.log(x);
   
}

//13.
{
    let executeOperation = function(a, b, func) {

        return func(a, b);
    }

    const add = (x, y) => x + y;
    const multiply = (x, y) => x * y;

    console.log(executeOperation(5, 3, add));
    console.log(executeOperation
        (5, 3, multiply));
    
    
} 

//14. 
{
    let repeat = function(func, n) {
        for (let i = 0; i < n; i++) {
            func();
        }
       
    }

    const sayHello = () => console.log("Hello!");
    
repeat(sayHello, 4);
    

}

//15.
{
    let student = {
        name: "Alice",
        marks: [85, 90, 78, 92],
        getAverage() {
            let sum = 0;
            for (let i = 0; i < this.marks.length; i++) {
                sum += this.marks[i];
            }
return sum / this.marks.length
        }

    }
    console.log(student.getAverage());
    
}

//16.
{

    let rectangle = {
    length: 10, 
    width: 5,
    getArea() {
        return this.length * this.width;
    },
    getPerimeter() {
        return 2 * (this.length + this.width);
    }

    }
    console.log(rectangle.getArea());
    console.log(rectangle.getPerimeter());
    
    
}