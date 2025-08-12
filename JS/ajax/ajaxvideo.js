// let btn = document.querySelector("button");
// btn.addEventListener("click",()=>{
let ajax = new XMLHttpRequest();
let url = "https://api.rss2json.com/v1/api.json?rss_url=" +
              "https://www.youtube.com/feeds/videos.xml?channel_id=UCWv7vMbMWH4-V0ZXdmDpPBA";

let url2 ="https://fakestoreapi.com/products";

ajax.open("GET", url2);
console.log(ajax);

ajax.onload = async ()=>{
    console.log(ajax.status);
    
}
// })