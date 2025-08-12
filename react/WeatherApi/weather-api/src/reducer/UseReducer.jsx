import React, { useReducer } from 'react'

let initialvalue =0;
let reducer = (state,action) =>{
    switch(action)
    {
        case 'incr':
            return state+1
        case 'decre':
            return state-1
        case 'reset':
            return initialvalue
        default :
            return state
    }
}
const UseReducer = () => {
    let [count,dispatch] = useReducer(reducer,initialvalue)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{dispatch('incr')}}>increment</button>
        <button onClick={()=>{dispatch('decre')}}>decre</button>
        <button onClick={()=>{dispatch('reset')}}>reset</button>
    </div>
  )
}

export default UseReducer