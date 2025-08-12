import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './component/Home'
import Contact from './component/Contact'
import About from './component/About'
import Navbar from './component/Navbar'
import Login from './component/Login'
import Home2 from './component/Home2'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      {/* <Navbar></Navbar> */}
      <Routes>
        <Route path='/' element={<Login></Login>}></Route>
        <Route path='/home' element={<Home2></Home2>}></Route>
        {/* <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/about' element={<About></About>}></Route> */}
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App