import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import Edit from './Edit'
import Create from './Create'
import { IoPersonAddSharp } from "react-icons/io5";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { toast } from 'react-toastify'



const Home = () => {
    let [user,setUser] = useState([])
    let navigate = useNavigate()

    let fetchDetails = async () =>{
        let data1 = await axios.get("http://localhost:8080/user")
        let {data} = data1
        // console.log(data);
        
        setUser(data)
    }
     useEffect(()=>{
        fetchDetails()
     },[])

     let deleteData = (id)=>{
        if(window.confirm("Are you sure you wnat to delete?")){
            axios.delete(`http://localhost:8080/user/${id}`)
        .then(()=>{
            window.location.reload()
            toast("Deleted Successfully")
        })
        .catch(()=>{
            console.log("error");
            
        })
        }
     }

  return (
    <div>
        <button><Link to='/create'><IoPersonAddSharp/></Link></button>
        {
            user.length > 0 && user? <table border="">
            <thead>
                <tr>
                <th>Name</th>
                <th>Id</th>
                <th>Role</th>
                <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((value,index)=>{
                        return(
                            <tr key={index}>
                                <td>{value.name}</td>
                                <td>{value.id}</td>
                                <td>{value.role}</td>
                                <td><button style={{color:"red"}} onClick={()=>{deleteData(value.id)}}><MdDeleteForever/></button>
                                <button><Link to={`/edit/${value.id}`}><FaEdit/></Link></button>
                                </td>
                            </tr>
                        )

                    })
                }
            </tbody>
        </table> : <h1>Data not found</h1>
        }
    </div>
  )
}

export default Home