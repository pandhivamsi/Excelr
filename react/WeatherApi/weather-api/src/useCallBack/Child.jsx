import React,{memo} from 'react'

const Child = ({data}) => {
    console.log("i am child");
    data()
    
  return (
    <div>
    </div>
  )
}

export default memo(Child)