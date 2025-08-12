import React, { useEffect, useState } from 'react'

const UseEffect = () => {
    let [state,setState] = useState([])

    useEffect(async ()=> {
        let data = await window.fetch("https://pixabay.com/api/?key=51124804-faaad9f94512ff716410ccba5&q=orange+flowers&image_type=photo&pretty=true");
        let res = await data.json()
        let hits = res.hits
        console.log(res);
        
        setState(hits)
    },[])
  return (
    <div>
        <table border="2">
            <thead>
                <tr>
                    <th>id</th>
                    <th>user</th>
                    <th>img</th>
                </tr>
            </thead>
            <tbody>
                {
                    state.map((value,index) =>{
                        return (
                            <tr key={index}>
                            <td>{value.id}</td>
                            <td>{value.user}</td>
                            <td><img src={value.largeImageURL} height="200px" width="200px"/></td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default UseEffect