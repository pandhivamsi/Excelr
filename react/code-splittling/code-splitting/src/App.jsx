import React from 'react'
import Master from './component/Master'
import { BrowserRouter } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Master/>
      </BrowserRouter>
    </div>
  )
}

export default App