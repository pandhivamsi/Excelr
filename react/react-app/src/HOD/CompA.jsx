import React from 'react'

const CompA = (WrappedComponent) => {
  return () =>{
    return(
        <WrappedComponent name = "Vamsi" arr={[10,20,30,40]} />
    )
  }
}

export default CompA