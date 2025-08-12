let btn1 = document.querySelector("#btn1");
btn1.onclick = ()=>{
    let video=document.querySelector("video");
    window.navigator.mediaDevices.getUserMedia({
        audio:true,
        video:{height:400, width:400}
    })
    .then((stream) =>{
        video.srcObject = stream
        video.play()
    })
    .catch(()=>{
        console.log("error occured");
    })
}

let btn4 = document.querySelector("#btn4");
let video = document.querySelector("video");

video.onclick =()=>{
    let res = video.classList.toggle("demo");
    if(res){
        video.play();
    }
    else{
        video.pause();
    }
}

btn4.onclick =()=>{
    let res = video.classList.toggle("demo");
    if(res){
        video.play();
        btn4.innerHTML="PAUSE";
    }
    else{
        video.pause();
        btn4.innerHTML="PLAY";
    }
}

//e.preventDefault() -> used to stop the page-reload in a form