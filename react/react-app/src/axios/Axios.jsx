import React, { useEffect, useState } from 'react'
import axios from "axios"

const Axios = () => {
    let [state,setState] = useState([])
    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((res) =>{
            let {data} =res;
            setState(data)
            console.log(data);
        })
        .catch(()=>{
            window.alert("error occured")
        })
    },[])
  return (
    <div>
        <table border="">
            <thead>
                <tr>
                    <th>id</th>
                    <th>title</th>
                    <th>price</th>
                    <th>img</th>
                    <th>brand</th>
                </tr>
            </thead>
            <tbody>
                {
                    state.map((value,index) =>{
                        return(
                            <tr key={index}>
                                <td>{value.id}</td>
                                <td>{value.title}</td>
                                <td>{value.price}</td>
                                <td><img src={value.image} height="200" width="200" /></td>
                                <td>{value.brand}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default Axios