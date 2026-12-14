//1. manipulating attributes
//getAttribute(attr) - retrieves the value
//getAttribute(attr, value) - changes the value
{
  //Select the main image
  let solarImg = document.querySelector("img");

  //Get the current ID
  let imageId = solarImg.getAttribute("id");
  console.log(imageId);

  //Change the ID
  solarImg.setAttribute("id", "galaxyImg");

  //Change the image source
  solarImg.setAttribute("src", "assets/earth.jpg");

  let source = solarImg.getAttribute("src");
  let alternate = solarImg.getAttribute("alt");
  console.log(source);
  console.log(alternate);
}

//2. manipulating style (inline)
//element.style.property = "value"
//css hyphens become camelCase in JS
{
  let heading = document.querySelector("h1");

  //change text color
  heading.style.color = "orange";

  //change background color (camelCase)
  heading.style.backgroundColor = "white";

  //Change font size
  heading.style.fontSize = "50px";
  //this adds inline styles
  //<h1 style="color: orange; background-color: black;">
}
//kebab-case
//camelCase

//3. the classList property

//classList.add()
//classList.remove()
//classList.contains()
//classList.toggle()

{
  let para = document.querySelector("#description");

  //add a class
  para.classList.add("highlight");
  //class name, not a CSS selector

  //remove a class
  para.classList.remove("highlight");

  //check if a class exists
  console.log(para.classList.contains("highlight"));

  //toggle: add if missing, remove if present
  para.classList.toggle("highlight");
  para.classList.toggle("highlight");
}
{
  let para = document.querySelector("p");

  //add a class
  para.classList.add("green");

  //remove a class
  para.classList.add("green");

  //check if class exists
  console.log(para.classList.contains("green")); //false

  //toggle: add if missing, remove if present
  para.classList.toggle("green"); //added
  para.classList.toggle("green"); //removed
}

//4. navigation (DOM Traversal)

//parentElement
//children
//previousElementSibling
//nextElementSibling
{
  let box = document.querySelector(".box");

  //find children of the box
  let boxChildren = box.children;
  console.log(boxChildren);

  //Navigate back to parent
  let list = document.querySelector("ul");
  console.log(list.parentElement);

  //Sibling navigation
  let firstLink = list.children[0];
  let secondLink = firstLink.nextElementSibling;
  console.log(firstLink);
  console.log(secondLink.innerText);
}

/*
let heading = document.querySelector("h1");
console.log(heading.parentElement);

let fruits = document.querySelectorAll("li");

console.log(fruits);
console.log(fruits[1].nextElementSibling.innerText);
console.log(fruits[2].previousElementSibling.innerText);
console.log(fruits[0].previousElementSibling);
*/

//4. Adding Elements

//appendChild(element)
//append(element, text)
//prepend(element)
//insertAjacentElement(pos, el)

{
  //create a button

  let newBtn = document.createElement("button");
  newBtn.innerText = "Explore More!";

  //select container
  let box = document.querySelector(".box");

  //add it at the end
  box.appendChild(newBtn);

  //OR: Add to the very top of body
  document.body.prepend(newBtn);
}

//insetAjacentElement Positions

//beforebegin
//afterbegin

//beforeend
//afterend

/*
beforebegin
<div>
afterbegin
<p>content</p>
beforeend
</div>
afterend

*/

//removing elements from page
//element.remove()
//parent.removeChild(Child)
{
  //Select all old images
  let oldImages = document.querySelectorAll(".oldImg");

  //remove the first one (Modern)
  oldImages[0].remove();

  //remove using parent method (old way)
  let imageContainer = document.querySelector(".images");
  imageContainer.removeChild(oldImages[1]);
}

//practice execercise
{
  //1
  let paragraph = document.querySelector("#description");
  //2
  paragraph.classList.add("highlight");
  //3
  let heading3 = document.createElement("h3");
  //4
  heading3.innerText = "Created by JS";

  paragraph.insertAdjacentElement("beforebegin", heading3);
}
