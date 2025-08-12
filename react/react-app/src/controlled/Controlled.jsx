import React, { useState } from 'react'
import { ToastContainer,toast } from 'react-toastify'
import Home from '../condition-rendering/Home'
import Error from '../condition-rendering/Error'


const Controlled = () => {
    let [name,setName] = useState('')
    let [email,setEmail] = useState('')
    let [password,setPassword] = useState('')
    let [isValid, setIsValid] = useState(null)

    let handleChange = (e)=>{
        e.preventDefault()
        let verify = (email === "test@example.com" && password ==="password123")
        verify === true ? setIsValid(true) : setIsValid(false)

    }

  return (
    <div>
    <form action="" id="form">
    <label htmlFor="username">Username:</label>
    <input type="text" id="" onChange={(e)=>{setName(e.target.value)}} /><br/><br/>

    <label htmlFor="email">Email:</label>
    <input type="email" id="" onChange={(e)=>{setEmail(e.target.value)}} /><br/><br/>

    <label htmlFor="password">Password:</label>
    <input type="password" id="" onChange={(e)=>{setPassword(e.target.value)}}/><br/><br/>

    <button onClick={handleChange}>Submit</button>
  </form>
      {isValid === true && <Home />}
      {isValid === false && <Error />}
    </div>
  )
} 

export default Controlled