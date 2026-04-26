/*
  DOM [Create Elements]
  - createElement
  - createComment
  - createTextNode
  - createAttribute
  - appendChild
*/

// let myElement = document.createElement("div");
// let myAttribute = document.createAttribute("data-custom")
// let myText = document.createTextNode(" Product 1 ")
// let myComment = document.createComment("This Is Div")

// myElement.className = "product"
// myElement.setAttributeNode(myAttribute)
// myElement.setAttribute("data-test", "Testing")

// // Append Text To Element
// myElement.appendChild(myText)
// // Append Comment To Element
// myElement.appendChild(myComment)
// // Apeend Element To Body
// document.body.appendChild(myElement)

// let myDiv = document.createElement("div")
// let myHeading = document.createElement("h3")
// let myPar = document.createElement("p")

// let myTextHeading = document.createTextNode("Product Title")
// let myTextPar = document.createTextNode("Product Description")

// myDiv.className = "product"

// // Add Heading Text
// myHeading.appendChild(myTextHeading)
// // Add Heading To Element div
// myDiv.appendChild(myHeading)
// // Add Par Text
// myPar.appendChild(myTextPar)
// // Add par To Element div
// myDiv.appendChild(myPar)

// document.body.appendChild(myDiv)

// for (let i = 1 ; i <= 100 ; i++){
//     let myDiv = document.createElement("div")
//     let myHeading = document.createElement("h3")
//     let myPar = document.createElement("p")

//     let myTextHeading = document.createTextNode(`Product Title ${i}`)
//     let myTextPar = document.createTextNode(`Product Description ${i}`)

//     myDiv.className = "product"
//     // Add Heading Text
//     myHeading.appendChild(myTextHeading)
//     // Add Heading To Element div
//     myDiv.appendChild(myHeading)
//     // Add Par Text
//     myPar.appendChild(myTextPar)
//     // Add par To Element div
//     myDiv.appendChild(myPar)

//     document.body.appendChild(myDiv)
// }

/*
  DOM [Deal With Childrens]
  - children
  - childNodes
  - firstChild
  - lastChild
  - firstElementChild
  - lastElementChild
*/

// let MyElement = document.querySelector("div")

// console.log(MyElement)
// console.log(MyElement.children)
// console.log(MyElement.childNodes)
// console.log(MyElement.childNodes[1])
// console.log(MyElement.firstChild)
// console.log(MyElement.lastChild)
// console.log(MyElement.firstElementChild)
// console.log(MyElement.lastElementChild)

/*
  DOM [Events]
  - Use Events On HTML
  - Use Events On JS
  --- onclick
  --- oncontextmenu
  --- onmouseenter
  --- onmouseleave

  --- onload
  --- onscroll
  --- onresize

  --- onfocus
  --- onblur
  --- onsubmit
*/

// let myEle = document.querySelector("button");

// myEle.onmouseleave = function(){
//   console.log("clicked")
// }

// window.onscroll = function(){
//   console.log("Scroll")
// }