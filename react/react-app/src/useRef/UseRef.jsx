import React, { useRef, useState } from 'react'
import video from '../assets/video.mp4'

const UseRef = () => {
    let [state,setState] = useState(true)
    let rf = useRef()
    let video1 = rf.current
    console.log(rf)
    let demo = ()=>{
        setState(!state)
         state ===true ?video1.play() : video1.pause()
    }
  return (
    <>
        <video ref={rf} src={video} height="300" width="400" onClick={demo}></video>
                <button onClick={demo}>
                    {
                        state === true?"play":"pause"
                    }
                </button>
    </>
  )
}

export default UseRef