import React from 'react'

const Child = (props) => {
    let {name,id,designation} = props.obj1
  return (
    <>
        <h1>my name is {props.name} and my id is {props.id} and iam a {props.designation}</h1>
        <hr />
        {
            props.arr.map((x) =>{
                return(
                    <>
                    <li>{x}</li>
                    </>
                )
            })
        }
        <hr />
        <button onClick={() =>{props.fun()}}>click</button>
        <hr />
        <h1>my name is {name} and id is {id} and i am a {designation}</h1>
    </>
  )
}

export default Child