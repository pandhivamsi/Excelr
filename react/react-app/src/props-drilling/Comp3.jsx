import React from 'react'

const Comp3 = (props) => {
  return (
    <>
    <h1>My Name is {props.name1}</h1>
    {
        props.children
    }
    </>
  )
}

export default Comp3