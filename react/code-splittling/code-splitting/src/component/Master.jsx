import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './Home'
import Dashboard from './Dashboard'

const About = React.lazy(()=> import('./About'))
const Master = () => {
  return (
    <div>
        <Routes>
            <Route path='/home' element={<Home></Home>}></Route>
            <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
            <Route path='/about' element={
                <React.Suspense fallback={<div>Data is loading....</div>}>
                    <About/>
                </React.Suspense>}>
            </Route>
        </Routes>
    </div>
  )
}

export default Master