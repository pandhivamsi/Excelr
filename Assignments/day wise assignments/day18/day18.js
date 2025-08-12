// 1st
function callback(callback){
    console.log("vamsi")
    callback()
}

function hello(){
    console.log("hello");
}

callback(hello)

// 2nd
let data= [1,2,4,3];
function processData(data,callback){
    data.forEach((x)=>{
        callback(x)
    })
}

processData(data,(num)=>{
    console.log(num)
})