import React from 'react'
import { useState } from 'react'
import Home from './Home'
import Error from './Error'
const Login = (props) => {
    let [state,setState] = useState(props.login)

    let change = ()=>{
        setState(false)
    }
  return (
    <>
    <button onClick={change}>click</button>
        {
           state ===true ? <Home/> : <Error/>
        }
    </>
  )
}

export default Login