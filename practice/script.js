let heading = document.querySelector("h1");
console.log(heading.parentElement);

let fruits = document.querySelectorAll("li");

console.log(fruits);
console.log(fruits[1].nextElementSibling.innerText);
console.log(fruits[2].previousElementSibling.innerText);
console.log(fruits[0].previousElementSibling);


let newBtn = document.createElement("button");

newBtn.innerText = "Explore Universe!";

document.body.appendChild(newBtn);

let head = document.createElement("h1");

head.innerText = "Hello Universe!";

let bottle = document.querySelector("#bottle");
bottle.appendChild(head);

//append means to add something to the very end of something else

//createElement() -> creates the element
//appendChild() -> adds the element to the DOM

let box = document.querySelector("#box");

let paragraph = document.createElement("p");
paragraph.innerText = "Explore the planets!";

box.prepend(paragraph);

//appendChild() - accepts a node (such as an HTML element)
//append() - accepts nodes and text, and can add multiple items


let square = document.querySelector("#square");

let heading2 = document.createElement("h2");
heading2.innerText = "Wasai";
square.appendChild(heading2);
square.append("Wow");

let heading3 = document.createElement("h2");
heading3.innerText = "Ara Ara";
square.append(heading3, "Yahooo!");

/*
<div>
  Hello World
</div>

- <div> is an element node
- Hello World is a text node
*/
let heading5 = document.querySelector("h5");
square.insertAdjacentElement("beforebegin", heading5);

square.insertAdjacentElement("afterbegin", heading5);