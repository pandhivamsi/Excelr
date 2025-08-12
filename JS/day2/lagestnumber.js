function largest(){
    let a = Number(prompt("enter the a value"));
    let b = Number(prompt("enter the a value"));
    let c = Number(prompt("enter the a value"));

    console.log(a+b+c);

    if(a>b && a>c)
    {
        console.log(`${a} is the largest number`);
    }
    else if(b>a && b>c)
    {
        console.log(`${b} is the largest number`);
    }
    else{
        console.log(`${c} is the largest number`)
    }
}

largest();