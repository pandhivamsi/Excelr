import React, { forwardRef } from 'react'

const Ccomp = forwardRef((props,ref) => {

  return (
    
        <input type='text' ref={ref}/>
  )
})

export default Ccomp