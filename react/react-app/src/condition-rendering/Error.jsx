import React from 'react'
import { ToastContainer,toast } from 'react-toastify'
import { MdCancel } from "react-icons/md";


const Error = () => {
    let ele = document.getElementById("form")
    ele.style.visibility = "hidden"
    toast('Login unsuccessfull',{
            position: "top-center",
            icon: <MdCancel />,
            
        }
        )
  return (
    <>
        <h1>i am a error componenet</h1>
        <ToastContainer/>
    </>
  )
}

export default Error