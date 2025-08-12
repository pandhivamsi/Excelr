// 1st way
let obj = {
    name:"Vamsi",
    id:1,
    obj : {
        a:"hi",
        b:"hello"
    },
    fun : ()=>{console.log("hekko")}
}

console.log(obj);
console.log(obj.name)
console.log(obj.fun());

//2nd way constructor

function object1(name,id)
{
    console.log(name);
    console.log(id);
}

let obj1 = new object1("vamsi",1);

// 3rd way

let a ={
    name : "vamsi",
    id : 123,
    b : [1,2,3,7],
}

console.log(Object.keys(a));
console.log(Object.values(a));
console.log(Object.freeze(a));
console.log(Object.isFrozen(a));
a.id = 543;
console.log(a);

let b ={
    name : "hi",
    id : 6,
    b : [1,2,3,7],
}

Object.seal(b);
console.log(Object.isSealed(b))
b.id =32;
console.log(b);
let c ={
    name : "vamsi",
    id : 123,
    b : [1,2,3,7],
}

let e ={
    name : "hu",
    id : 23,
    b : [1,3,7]
}

let f ={
    hi : "vamsi",
    hello : 123,
    ru : [1,2,3,7]
}
delete c.b;
console.log(c);
  let h = Object.assign({},e,f);
  console.log(h);
  
