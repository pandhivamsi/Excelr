import React from 'react'
import Parent1 from './Parent1'

const Child1 = (props) => {
  return (
    <div>
        <h1>
            My name is {props.word}
        </h1>
    </div>
  )
}

export default Parent1(Child1)