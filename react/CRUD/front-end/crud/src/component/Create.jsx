import React, { useState } from 'react'
import './create.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {toast} from 'react-toastify'

const Create = () => {
    let [name,setName] = useState()
    let [id,setId] = useState()
    let [role,setRole] = useState()
    let navigate = useNavigate()

    let createData =  (e)=>{
        e.preventDefault()
        let payload = {name,id,role}
        if(name && role){
        axios.post(`http://localhost:8080/user/`,payload)
        .then(()=>{
            navigate('/')
            toast("Data Created Successfully")
        })
        .catch(()=>{
            console.log("error");
            
        })
    }
    else{
        console.log("error");   
    }        
    }
  return (
    <div>
        <form class="form">
            <input placeholder="Enter the name" class="input" type="text" onChange={(e)=>{setName(e.target.value)}}/>
            <input placeholder="Enter the id" class="input" type="tel" onChange={(e)=>{setId(e.target.value)}}/>
            <input placeholder="enter the role" class="input" type="text" onChange={(e)=>{setRole(e.target.value)}}/>
            <button id='btn' onClick={createData}>Create</button>
        </form>
    </div>
  )
}

export default Create