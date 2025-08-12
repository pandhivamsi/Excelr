import React from 'react'
import { useState } from 'react'

const IncreDecre = () => {
let [state,setState] = useState(0)

let incre = ()=>{
    setState(state+1)
}
let reset = () =>{
    setState(0)
}
let decre = () =>{
    if(state>0){
    setState(state-1)
    }
}

let incre5 = ()=>{
    for(let i =0;i<5;i++){
        setState(prevState => prevState +1)

    }
}
    
  return (
    <>
    <h1>{state}</h1>
    <button onClick={incre}>increment</button>
    <button onClick={reset}>reset</button>
    <button onClick={decre}>decrement</button>
    <button onClick={incre5}>incre5</button>
    </>
  )
}

export default IncreDecre