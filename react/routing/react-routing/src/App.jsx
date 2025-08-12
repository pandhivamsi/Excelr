import React from 'react'
// import Master from './component/Master'
import { BrowserRouter } from 'react-router-dom'
import './app.css'
import Master from './Assignment/Master'
import Mastertest from './Assignment/Mastertest'

const App = () => {
  return (
    <div>
      <BrowserRouter>
          {/* <Master /> */}
          <Master/>
      </BrowserRouter>
    </div>
  )
}

export default App