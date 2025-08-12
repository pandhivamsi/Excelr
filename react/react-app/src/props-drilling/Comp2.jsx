import React from 'react'
import Comp3 from './Comp3'
const Comp2 = (props) => {
  return (
    <>
    <Comp3 name1 ={props.name} />
    <Comp3 name1 = {props.name}>
        <h1>i am a comp3</h1>
        <p>hello this is Vamsi</p>
    </Comp3>
    </>
  )
}

export default Comp2