//dom events

//1.event
//click
//mouseenter
//keydown

//2. event listeners
//element.addEventListener(event, callback)

//addEventListener(event, callback)

// {
//   let btn = document.querySelector("button");

//   btn.addEventListener("click", function () {
//     console.log("Button was clicked!");
//     alert("Action Triggered!");
//   });
// }

// {
//     let btn = document.querySelector("button");
//     btn.addEventListener("click", function() {
//         console.log("Subscribed!");
        
//     });
// }

//3. mouse & pointer events
//click
//dbclick
//mouseenter
//mouseleave
// {
//   let box = document.querySelector(".box");

//   //change color when mouse enters
//   box.addEventListener("mouseenter", function () {
//     console.log("Mouse entered the box!");
//     box.style.backgroundColor = "yellow";
//   });

//   //reset color when mouse leaves
//   box.addEventListener("mouseleave", function () {
//     box.style.backgroundColor = "skyblue";
//   });
// }

//4. this in event listeners

// {
//     let h1 = document.querySelector("h1");

//     h1.addEventListener("click", function() {
//         this.style.color = "red";
//     });

//     let btn = document.querySelector("button");

//     btn.addEventListener("click", function() { this.style.color = "red";});
// }
// {
//   let h1 = document.querySelector("h1");
//   let h3 = document.querySelector("h3");
//   let btn = document.querySelector("button");

//   function changeColor() {
//     //this refers to the clicked element
//     console.dir(this.innerText);
//     this.style.backgroundColor = "lightblue";
//   }

//   //same function for multiple elements
//   h1.addEventListener("click", changeColor);
//   h3.addEventListener("click", changeColor);
//   btn.addEventListener("click", changeColor);
//   console.log(h1, h3, btn);
//   console.log(h1);
//   console.log(h3);
//   console.log(btn);
// }

//5. keyboard events

//keydown
//keyup
//event.key - what character or action did the user produce
//event.code - which physical key did the user press

// {
//     let input = document.querySelector("input");

//     input.addEventListener("keydown", function(event) {
//         console.log("Character:", event.key);
//         console.log("Physical Key:", event.code);

//         if (event.code === "ArrowUp") {
//             console.log("Move Character Up");
//         }
//     });
// }

//6. form events & preventDefault()
//event.preventDefault();

// {
//     let form = document.querySelector("form");

//     form.addEventListener("submit", function(event) {

//         event.preventDefault();
//         //Stop the page reload

//         console.log("Form submitted!");

//         //extract data safely
//         let input = document.querySelector("input");

//         console.log("User Typed:", input.value );     
//     });
// }

//7. extracting form data
//element.value
//innerText is for regualr HTML elements
//value is specifically for form inputs
// {
//     let form = document.querySelector("form");

//     form.addEventListener("submit", function(event) {
//         event.preventDefault();

//             let username = document.querySelector("#username");

//     //get what the user typed
//     let userValue = username.value;
//     console.log(userValue);

//     });   
// }

//8. change vs input events

//input
//change

// {
//     let textInput = document.querySelector("#text-box");

//     //fires instantly for every letter typed
//     textInput.addEventListener("input", function() {
//         console.log("Typing...", this.value);
        
//     });

//     //fires only when user clicks outside
//     textInput.addEventListener("change", function() {
//         console.log("Final value:", this.value);
        
//     });
// }


// {
//     let textInput = document.querySelector("#text-box");

//     let count = document.querySelector("#count");

//     textInput.addEventListener("input", function() {
//         let characterCount = this.value.length;

//         count.textContent = characterCount;
//     })
// }

//10. Interactive editor
{
    let input = document.querySelector("#myInput");

    let display = document.querySelector("#displayPara");

    input.addEventListener("input", function() {
        display.innerText = input.value;
    });
}