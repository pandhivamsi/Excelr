import React from 'react'
import { useRef } from 'react'
import { FaInstagram } from "react-icons/fa";


const UnControlled = () => {
    let name = useRef('')
    let email = useRef('')
    let password = useRef('')

    let handleChange = (e)=>{
        e.preventDefault()
        console.log(
            {
                name1:name.current.value,
                email1:email.current.value,
                password1:password.current.value
            }
        );
        
    }
  return (
    <div>
        <span><FaInstagram/></span>
        <form action="">
            Name:<input type="text" name="" id="" ref={name}/>
            <br/>
            Email:<input type="text" name="" id="" ref={email}/>
            <br/>
            Password:<input type="text" name="" id="" ref={password}/>
            <br/>
            <button onClick={handleChange}>submit</button>
        </form>
    </div>
  )
}

export default UnControlled