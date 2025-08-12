let table = document.querySelector("table");
window.fetch("api.json")
.then((res) => res.json())
.then((data) =>{
    console.log(data)

    data.map((x)=>{
        let tr = `
            <td>${x.name}</td>
            <td>${x.id}</td>
            <td><img src =${x.img} /></td>
            <td>${x.designation}</td>
        `
        table.innerHTML +=tr;
    })
})

let table2 = document.getElementById("table1")
window.fetch("api.json")
.then((res)=>res.json())
.then((data)=>{
    data.map((x)=>{
        let tr = `
        <td>${x.name}</td>
        <td>${x.id}</td>
        <td><img src =${x.img} /></td>
        <td>${x.designation}</td>
        
        `
        table2.innerHTML +=tr;
    })
})