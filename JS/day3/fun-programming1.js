let main = function(task1, task2)
{
    console.log(task1(), task2())
}

main(function(){
    return "iam call back1"
}, function(){
    return "i am call back2"
})


let operation = function(task)
{
    let a = Number(prompt("enter a value"))
    let b = Number(prompt("enter b value"))
    console.log(task(a,b));
}

operation (function(a,b)
{
    return a + b
})

operation(function(a,b)
{
    return a - b
})

operation(function(a,b)
{
    return a*b
})