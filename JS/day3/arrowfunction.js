//implicit arrow function
let demo = _ =>console.log("hello");
console.log(demo);
demo();

let demo1 = (a,b) =>console.log(a + b);
demo1(10,20);

//explicit
let demo2 = _ => {return "hello"}
console.log(demo2);
console.log(demo2());

let demo3 = (a,b) => {return a+b}
console.log(demo3(100,200))