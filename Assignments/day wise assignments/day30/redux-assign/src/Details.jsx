import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './loader.css'

const Details = () => {
    let [user, setUser] = useState([])
    let [isloading, setIsLoading] = useState(true)
    let fetchDetails = async () => {
        let data1 = await axios.get("http://localhost:8080/user")
        let { data } = data1
        console.log(data);

        setUser(data)
        setIsLoading(false)
    }

    useEffect(() => {
        setTimeout(() => {
            fetchDetails()
        }, 4000)

    }, [])
    return (
        <div>
            {isloading? (
                <div className='spinner'></div>
            ) : (
                user.map((value) => (
                    <p key={value.id}>{value.name}</p>
                ))
            )}
        </div>
    )
}

export default Details