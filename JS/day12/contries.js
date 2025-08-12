let data = async()=>{
    let res = await window.fetch("countries.json")
    // let a =document.getElementById("country");
    let d = document.getElementById("data");
    let data1 = await res.json();
    data1.map((x)=>{
        let option = `<option value =${x.country}> ${x.country}</option>`
        // a.innerHTML +=option;
        d.innerHTML +=option;
    })
}

data();