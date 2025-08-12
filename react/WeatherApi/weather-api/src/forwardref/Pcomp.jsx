import React, { useRef } from 'react'
import Ccomp from './Ccomp'

const Pcomp = () => {
    let demo = useRef()


    let onChange = ()=>{
        demo.current.focus()
        demo.current.style.height ="50px"
    }
  return (
    <div>
        <Ccomp ref={demo}/>
        <button onClick={onChange}>click</button>
        
    </div>
  )
}

export default Pcomp