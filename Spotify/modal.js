let login = document.querySelector("#hover1")
let sec = document.querySelector("#section1");
login.onmouseover = () => {
    let modal = document.getElementById("modal");
    let res = modal.classList.toggle("demo");
    if(res){
        modal.style.display="block";
    }
    else{
        modal.style.display ="none";
    }
}

sec.onmouseover = () => {
    let modal = document.getElementById("modal");
    modal.style.display ="none";
    sec.style.filter="none";
}


//event loop : it is a mechanism it used look after the call stack.
//Asynchronous : it will give time the other function to execute first.