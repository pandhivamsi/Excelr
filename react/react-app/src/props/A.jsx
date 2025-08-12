import React from 'react'
import { useState } from "react";
import B from "./B";

const A = () => {
    let [demo,setDemo] = useState({
        name:"teja",
        id:12,
        marks:225
    });
    let changeData = ()=>{
        setDemo({
        name:"Vamsi",
        id:32,
        marks:330
        })
    }
  return (
    <>
        <B name={demo.name} id={demo.id} marks={demo.marks}/>
        <button onClick={changeData}>click</button>
    </>
  )
}

export default A