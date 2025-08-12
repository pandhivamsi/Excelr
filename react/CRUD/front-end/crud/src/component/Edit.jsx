import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const Edit = () => {
    let [name,setName] = useState()
    let [id,setId] = useState()
    let [role,setRole] = useState()
    let navigate = useNavigate()
    let {userid} =useParams()
    useEffect(()=>{
        axios.get(`http://localhost:8080/user/${userid}`)
        .then((res)=>{
            //console.log(res.data);
            let {data} = res
            setName(data.name)
            setId(data.id)
            setRole(data.role)
        })
        .catch(()=>{
            console.log("error");
        })
    },[])

    let editData = (e)=>{
        e.preventDefault()
        let payload= {name,id,role}
        axios.put(`http://localhost:8080/user/${userid}`,payload)
        .then(()=>{
            toast("Edited successfully")
            navigate('/')
        })
        .catch(()=>{
            console.log("error");
        })
    }

  return (
    <div>
         <form class="form">
            <input placeholder="Enter the name" class="input" type="text" value={name} onChange={(e)=>{setName(e.target.value)}}/>
            <input placeholder="Enter the id" readOnly class="input" type="tel" value={id} onChange={(e)=>{setId(e.target.value)}}/>
            <input placeholder="enter the role" class="input" type="text" value={role} onChange={(e)=>{setRole(e.target.value)}}/>
            <button id='btn' onClick={editData}>Edit</button>
        </form>
    </div>
  )
}

export default Edit