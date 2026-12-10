console.log("Dom Accessing");

var headingEl = document.querySelector("h1")!;
var anchorEl = document.querySelector("a")!;
var anchorElClass = document.querySelector(".anchor-class")! as HTMLAnchorElement;
var headingElClass = document.querySelector(".heading-class")! as HTMLHeadingElement;

console.log(headingEl?.textContent);
console.log(anchorEl?.href);
console.log(anchorElClass?.href);
console.log(headingElClass?.classList);