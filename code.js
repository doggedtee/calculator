// variable hoisting
console.log(a); // what prints?
var a = 10;
console.log(a);

// let is not hoisted the same way
// console.log(b); // this would crash — try it after
let b = 20;

// function hoisting
sayHello();

function sayHello() {
    console.log("Hello!");
}

// function expression is NOT hoisted
// sayBye(); // this would crash — try it after
const sayBye = () => {
    console.log("Bye!");
};

sayBye();
