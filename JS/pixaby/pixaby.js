let btn = document.querySelector("button");

btn.addEventListener("click", async ()=>{
    let search = document.querySelector("input").value;
    if(search === ""){
        window.alert("enter any word");
    }
    else {
    let per_page =12;
    let data = await window.fetch(`https://pixabay.com/api/videos/?key=51124804-faaad9f94512ff716410ccba5&q=${search}&pretty=true&per_page`)
    // let data = await window.fetch(`https://pixabay.com/api/?key=51124804-faaad9f94512ff716410ccba5&q=${search}&image_type=photo&pretty=true&per_page=${per_page}`)
    let res = await data.json();
    let {hits} = res;
    let container = document.getElementById("container");
    hits.map((x)=>{
        let url = x.videos.medium.url;
        //let img = `<img src =${x.largeImageURL}>`
        let vid = `<video controls autoplay muted height="240" width="320">
  <source src=${url} type="video/mp4"/></video>`
        //container.innerHTML +=img;
         container.innerHTML +=vid;
        
    })
}
})
