import React from 'react'
import { ToastContainer,toast } from 'react-toastify'

const Toast = () => {
    let tt =() => toast("Form submitted Successfully")
  return (
    <div>
        <ToastContainer />
    </div>
  )
}

export default Toast