import React, { Fragment } from 'react'
import CompA from './CompA'

const CompB = (props) => {
  return (
    <div>
        <h1>hi my name is {props.name}</h1>
        {
            props.arr.map(value, index =>{
                return (
                <Fragment key={index}>
                    <li>{value}</li>
                </Fragment>
            )
            })
        }
    </div>
  )
}

export default CompA(CompB)