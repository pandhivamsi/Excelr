import React, { useRef } from 'react'
import axios from 'axios'
import { useState } from 'react'

const Weather = () => {
let city = useRef() 
let [state,setState] = useState()

let handleChange = async (city) =>{
    if(city === ""){
        window.alert("enter any name")
        return;
    }
    console.log(city);
    let api_key = '3318b76c1e55aea0bf5de78674f05a0d'
    let res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`)
    let {data} = res
    console.log(data);
    setState(data)
}
  return (
    <div>
        City:<input type='text' ref={city}/>
        <button onClick={()=>{handleChange(city.current.value)}}>search</button>
        <div>
            {
                state && <>
                <h3>City name :{state.name}</h3>
                <h3>Humidity:{state.main.humidity}%</h3>
                <h3>Temperature:{Math.floor(state.main.temp)}&deg; C</h3>
                <h3>{state.weather[0].description}</h3>
                <h3>Wind speed : {state.wind.speed}Km/h</h3>
                </>
            }
        </div>
    </div>
  )
}

export default Weather