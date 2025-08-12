import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import Error from './Error'
import NotFound from './NotFound'
import Mobile from './Mobile'
import Shoes from './Shoes'
import Laptop from './Laptop'

const Master = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Login></Login>}></Route>
            <Route path='/dashboard' element={<Dashboard></Dashboard>}>
                <Route path='/dashboard/mobile' element={<Mobile></Mobile>}></Route>
                <Route path='/dashboard/shoes' element={<Shoes></Shoes>}></Route>
                <Route path='/dashboard/laptops' element={<Laptop></Laptop>}></Route>
            </Route>
            <Route path='/error' element={<Error></Error>}></Route>
            <Route path='*' element={<NotFound></NotFound>}></Route>
        </Routes>
    </div>
  )
}

export default Master