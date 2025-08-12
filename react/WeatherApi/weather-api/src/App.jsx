import React from 'react'
import Weather from './Weather'
import './App.css'
import Pcomp from './forwardref/Pcomp'
import UseReducer from './reducer/UseReducer'
import ImageUpdate from './reducer/ImageUpdate'
import UseCallBack from './useCallBack/UseCallBack'

const App = () => {
  return (
    <div>
      {/* <Weather/> */}
      {/* <Pcomp/> */}
      {/* <UseReducer/> */}
      {/* <ImageUpdate/> */}
      <UseCallBack/>
    </div>
  )
}

export default App