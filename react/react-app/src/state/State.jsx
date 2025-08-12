import { useState } from "react"

const State = () => {
    let [demo,setDemo] = useState("teja")
    let changeName = ()=>{
        setDemo("Vamsi")
    }
  return (
    <div>
        <h1>i am {demo}</h1>
        <button onMouseOver={changeName}>click</button>
    </div>
  )
}

export default State