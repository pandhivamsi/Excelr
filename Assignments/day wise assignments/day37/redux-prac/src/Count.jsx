import React from 'react'
import {useDispatch, useSelector} from 'react-redux'

const Count = () => {
    let count = useSelector(state => state.count)
    let dispatch = useDispatch()
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{dispatch({type:'Increment'})}}>Incre</button>
        <button onClick={()=>{dispatch({type:'Decrement'})}}>Decre</button>
        <button onClick={()=>{dispatch({type:'Reset'})}}>Reset</button>
    </div>
  )
}

export default Count