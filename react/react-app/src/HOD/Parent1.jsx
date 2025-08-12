import React, { useState } from 'react'

const Parent1 = (WrappedComponent) => {
    return ()=>{
        let [name,setName] = useState("vamsi")
        return (
             <div>
                <WrappedComponent word ={name}/>
            </div>
            )
         }
  
}

export default Parent1