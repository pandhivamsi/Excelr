import React from 'react'
import BComp from './BComp'

const AComp = () => {
    let arr = [
        {
            name:"vamsi",
            id:1,
            role:"developer"
        },
        {
            name:"teja",
            id:2,
            role:"tester"
        },
        {
            name:"siva",
            id:3,
            role:"devops"
        },
        {
            name:"sravani",
            id:4,
            role:"support"
        }

    ]
  return (
    <div>
        <BComp map={arr}/>
    </div>
  )
}

export default AComp