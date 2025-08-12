let btn = document.querySelector("button")

btn.addEventListener("click" , () => {

    let search = document.querySelector("input").value
    console.log(search);
    
    let per_page = 4

    if(search === "")
    {
        window.alert("enter something")
        return
    }

    let ajax = new XMLHttpRequest()

    ajax.open("GET" , `https://pixabay.com/api/videos/?key=51124804-faaad9f94512ff716410ccba5&q=${search}&pretty=true&per_page=${per_page}`)
    console.log(ajax)
    ajax.onload = () => {
        let res = JSON.parse(ajax.response)
        console.log(res);
        let {hits} = res
        let container = document.getElementById("container")
        hits.map((x)=>{
            let url = x.videos.medium.url;
            let vid = `<video src = ${url} controls/></video>`
            container.innerHTML +=vid;
        })
    }
    ajax.send()
})