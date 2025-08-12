import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    let name = useRef("")
    let pass = useRef("")

    let nav = useNavigate()

    let handleClick = ((e)=>{
        e.preventDefault()
        if(name.current.value ==="admin" && pass.current.value ==="admin@123")
        {
            nav('/home')
            
        }
        else{
            window.alert("incorrect password/username")
        }
    })
  return (
    <div>
        <form action="">
            username:<input type='text' ref={name}/><br />
            password:<input type='password' ref={pass}/><br />
            <button onClick={handleClick}>Submit</button>
        </form>
    </div>
  )
}

export default Login