import React, { useReducer, useRef } from 'react'
import img1 from '../assets/one.jpg'
import img2 from '../assets/two.jpg'

let initialvalue = img1
let reducer = (state,action) =>{
    switch(action)
    {
        case 'change':
            return img2
        case 'prev' :
            return img1
    }
}
const ImageUpdate = () => {
    let [count,dispatch] = useReducer(reducer,initialvalue)

  return (
    <div>
        <img src={count} alt="" />
        <button  onClick={()=>{dispatch('change')}}>click</button>
        <button  onClick={()=>{dispatch('prev')}}>prev</button>
    </div>
  )
}

export default ImageUpdate