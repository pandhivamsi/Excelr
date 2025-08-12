import React from 'react'
import { ToastContainer,toast } from 'react-toastify'

const Home = () => {
    let ele = document.getElementById("form")
    ele.style.visibility = "hidden"
    toast('login successfull',{
        position: "top-center",
    }
    )
  return (
    <>
    <h1>i am a home component</h1>
    <ToastContainer/>
    </>
  )
}

export default Home