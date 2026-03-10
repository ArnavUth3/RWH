console.log("Hi,ths is SOP");

//var name ="arnav"; // var is not used
let city = "bangalore";
const college = "MSR";

console.log(name + city + college);
let age = 20;
if (age > 18) {
  console.log("Adult");
} else {
  console.log("minor");
}
//function
function greet() {
  console.log("arnav hi");
}
greet();
function add(a, b) {
  return a + b;
}
console.log(add(5, 6));
const multiply = function (x, y) {
  //declaration function
  return x * y;
};
console.log(multiply(5, 6));
const meet = () => {
  alert("this is arrow function0");
};
meet();
// DOM document object model
//html is a documnet
//ele in html are objects
let count = 0;
function increase() {
  count++;
  document.getElementById("count").innerText = count;
}
function decrease() {
  count--;
  document.getElementById("count").innerText = count;
}
function changebg() {
  let r = Math.trunc(Math.random() * 255);
  let g = Math.trunc(Math.random() * 255);
  let b = Math.trunc(Math.random() * 255);
  const bodybg = document.querySelector("body");
  bodybg.style.cssText = `background-color: rgb(${r} ${g} ${b})`;
  const h2bg = document.querySelector("#rgb");
  h2bg.innerHTML = ` rgb:(${r} ${g} ${b})`;
}
