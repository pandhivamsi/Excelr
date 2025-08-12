let btn = document.querySelector("button")
console.log(btn);


btn.addEventListener("click" , () => {

    let search = document.querySelector("input").value
    console.log(search);
    
    let per_page = 10

    if(search === "")
    {
        window.alert("enter something")
        return
    }

    let ajax = new XMLHttpRequest()

    ajax.open("GET" , `https://pixabay.com/api/videos/?key=51124804-faaad9f94512ff716410ccba5&q=${search}&pretty=true&per_page=${per_page}`)

    ajax.onload = () => {
        console.log(ajax);
        // console.log(ajax.response);
        // let res = JSON.parse(ajax.response)
        // console.log(res);
        // let {hits} = res
        // console.log(hits);
 
        // let container = document.querySelector("#container")
        // console.log(container);

        // hits.map((x) => {
        //     console.log(x);
        //     console.log(x.videos);
        //     let {medium} = x.videos
        //     console.log(medium.url);
        //     let video = `<video src=${medium.url} controls></video>`

        //     container.innerHTML += video
        // })
        
        
    }

    ajax.send()

})