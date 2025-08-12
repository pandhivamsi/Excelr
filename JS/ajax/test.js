let ajax = new XMLHttpRequest()
// console.log(ajax);

//step 2:- use open(http method , URL) method
let url = "https://api.rss2json.com/v1/api.json?rss_url=" +
              "https://www.youtube.com/feeds/videos.xml?channel_id=UCWv7vMbMWH4-V0ZXdmDpPBA";
ajax.open("GET" , url)

//step 3 : - use onload property (logic)

ajax.onload = async () => {
    // console.log(ajax);
    // console.log(ajax.status);
    // console.log(ajax.response);

    let res = await JSON.parse(ajax.response)
    console.log(res);
    let data = res.items;
        
    let div = document.getElementById("container")
    console.log(div);
    
    data.map((x) => {
        console.log(x);
         let url = x.link;
//         x.link.split("v=")[1]

//         let vid = `<video controls autoplay muted height="240" width="320">
//   <source src=${url} type="video/mp4"/></video>`
        
//         div.innerHTML += vid

        let videoId = x.link.split("v=")[1]; // extract video ID
        let embed = `<iframe width="320" height="240" 
              src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
              frameborder="0" allow="autoplay"; allowfullscreen></iframe>`;
        div.innerHTML += embed;
    })
    
}

//step4 : use send()
ajax.send()