//day - 10
//the document object model (DOM)

// console.dir(document);
//Output: #document
//Shows the entire document as an object
//with properties like:
// - body, head, title:
// - methods like getElementById()

//Selecting Elements by ID
//Method: document.getElementById("id_name")

//Selecting the main image
{
  let mainImage = document.getElementById("mainImg");
  console.log(mainImage);
  //Output: <img src="..." id="mainImg">

  //Selecting the heading
  let heading = document.getElementById("heading1");

  console.log(heading.textContent);
  heading.textContent = "Learning JavaScript!";

  let paragraph = document.getElementById("description");
  console.log(paragraph);
  console.log(paragraph.textContent);
}

//absolute path
//relative path

//Selecting Elements by Class
//Method: document.getElementsByClassName("class")
//Selecting all small images
{
  let oldImages = document.getElementsByClassName("oldImg");

  console.log(oldImages);

  //Output: HTMLCollection(3) [img, img, img]

  //Access individual elements
  console.log(oldImages[0]);
  console.log(oldImages[1]);
}

{
  let elements = document.getElementsByClassName("text");
  console.log(elements.length);
  console.log(elements[1].textContent);
}

//Selecting Elements by Tag
//Method: document.getElementsById("tag")
{
  //Selecting all paragraph tags
  let paragraph = document.getElementsByTagName("p");
  console.log(paragraph);
  //Output: HTMLCollection of all <p> elements

  //Selecting all links
  let links = document.getElementsByTagName("a");
  console.log(links.length);
  //Total number of links
}

//querySelector
//# for id and . for class
//querySelector() - returns the first matching element
//querySelectorAll() - returns all matching elements (Nodelist)
//uses css selector syntax
{
  //select first paragraph
  let firstPara = document.querySelector("p");
  console.log(firstPara);

  //Select element with id 'description'
  let desc = document.querySelector("#description");
  console.log(desc);

  //Select all links inside .box class
  let boxLinks = document.querySelectorAll(".box a");
  console.log(boxLinks);
  //Output: Nodelist of all links in .box
}
{
  let result = document.querySelector(".heading2");
  console.log(result.textContent);
}
{
  let result = document.querySelectorAll(".heading2");
  console.log(result.length);
}

//More querySelector Examples
{
  //Select first link in the box
  let firstBoxLink = document.querySelector(".box a");
  console.log(firstBoxLink);

  //Select all items with class 'boxLink'
  let allBoxLinks = document.querySelectorAll(".boxLink");
  console.log(allBoxLinks);

  //Select first list item
  let firstLi = document.querySelector("li");
  console.log(firstLi);

  //Complex selector
  let nestedLink = document.querySelector("ul ul li a");
  console.log(nestedLink);
}

//three main properties
//innerText
//textContent
//innerHTML

//innerText Property
{
  let para = document.querySelector("#description");

  //Get visible text
  console.log(para.innerText);

  //Change text
  let heading = document.querySelector("h1");
  heading.innerText = "Our Solar System";
  console.log(heading);
}

{
  let heading = document.querySelector("h1");
  heading.innerText = "Learning DOM";
  console.log(heading);
}

//textContent Property
{
  let para = document.querySelector("#description");
  console.log(para);

  //Get all text content
  console.log(para.textContent);
  //all text including hidden content
  //and extra whitespace

  //Set text content
  para.textContent = "New paragraph content";
  //Replaces everything with plain text
  
}

//textContent
{
    let description = document.querySelector("#desc");
    console.log(description.textContent);
    description.textContent = "NEW";
    console.log(description);
}

//innerHTML Property
{
    let para = document.querySelector("#description");

    //Get HTML content
    console.log(para.innerHTML);

    
    //Set HTML content
    let heading = document.querySelector("h1");
    heading.innerHTML = "<u>Our Solar System is Amazing!</u>";
    //adds underline with html tag

    let Lb = document.querySelector("#labubu");
    console.log(Lb.innerHTML);
    
}

{
    let title = document.querySelector("#title");
    console.log(title.innerHTML);
    console.log(title.textContent);
    
    
}

//DOM selection methods summary
/*
1. getElementById()
2. getElementsByClassName()
3. getElementsByTagName()
4. querySelector()
5. querySelectorAll()
*/


//Practice Challenge!
//1.
{
let mainHeading = document.getElementsByTagName("h1");
mainHeading.innerText = "Our Amazing Solar System"
console.log(mainHeading);

}

//2.
{
    let allImages = document.getElementsByClassName(".oldImg");
    console.log(allImages.length);
    
}

//3.
{
    let description = document.getElementById("#description");
    console.log(description);
    
}

//4.
{
    let allBoxLinks = document.querySelectorAll(".box a");
    console.log(allBoxLinks);
    
}

//5.
{
    let change = document.querySelector("h2");
    change.innerHTML = "star";
    console.log(change);
    
}