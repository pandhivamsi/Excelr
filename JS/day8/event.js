
let btn = document.querySelector("button");
btn.textContent=String(prompt("enter the name"));

btn.onmouseover =()=>{
    document.body.style.transition="ease all 2s";
    document.body.style.backgroundColor=btn.textContent;
    
    console.log(btn.textContent);
}