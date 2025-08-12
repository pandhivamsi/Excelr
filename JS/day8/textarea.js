let a = document.querySelector("#demo1");
let b = document.querySelector("#demo2");

a.onkeyup=()=>{
    let res = a.value;
    b.value=res;
}

let c = document.querySelector("#demo3");
let d = document.querySelector("button");

d.onclick =()=>{
    let text = c.value;
    let speech = new SpeechSynthesisUtterance();
    speech.text=text;
    speechSynthesis.speak(speech);
}