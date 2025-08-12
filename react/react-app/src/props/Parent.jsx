import React from 'react'
import Child from './Child'
const Parent = () => {
    let demo = ()=>{
        window.alert("i am a function")
    }
    let obj = {
        name:"Vamsi",
        id:12,
        designation:"deveoper"
    }
  return (
    <>
        <Child name ="kumar" id ={10} designation ="developer" arr={[10,20,30,40]} fun={demo} obj1={obj} boolean={true}/>
    </>
  )
}

export default Parent