import React, { useState } from 'react'
import video from '../assets/video.mp4'

const Video = () => {
    let [state,setState] = useState(true)
    let demo = ()=>{
        let vid= document.getElementById("video")
        setState(!state)
        state ===true ?vid.play() : vid.pause()
    }
  return (
    <>
        <video src={video} height="300" width="400" id="video" onClick={demo}></video>
        <button onClick={demo}>
            {
                state === true?"play":"pause"
            }
        </button>
    </>
  )
}

export default Video