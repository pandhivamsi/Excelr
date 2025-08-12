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
    console.log(task(10,10));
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