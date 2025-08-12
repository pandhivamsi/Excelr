let table = document.querySelector("table");
let ajax1 = new XMLHttpRequest() , ajax2 = new XMLHttpRequest() ;
ajax1.open("GET", "https://fakestoreapi.com/products")
ajax1.onload = () =>{
console.log(ajax1);
    let data1 = JSON.parse(ajax1.response)
    console.log(data1);
    ajax2.open("GET" , `https://pixabay.com/api/?key=51124804-faaad9f94512ff716410ccba5&q=flower&image_type=photo&pretty=true&per_page=20`)
    ajax2.onload = () =>{
        let data2 = JSON.parse(ajax2.response)
        console.log(data2);
            let {hits} =data2
            for(let i =0; i<data1.length;i++){
                let pr = data1[i]
                console.log(pr);
                let x = hits[i]

                let tr = `
                <tr>
                <td>${pr.id}</td>
                <td>${pr.price}</td>
                <td><img src =${x.largeImageURL}></td>
                </tr>
                `
                table.innerHTML +=tr;
            }
  
 } 
    ajax2.send()
}
ajax1.send()