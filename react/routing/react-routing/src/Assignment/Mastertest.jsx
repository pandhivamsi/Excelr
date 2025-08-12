import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignIn from '../pages/SignIn'
import Dashboard from '../pages/Dashboard'
import Classrooms from '../pages/Classrooms'
import Assessments from '../pages/Assessments'
import Store from '../pages/Store'
import Calender from '../pages/Calender'
import News from '../pages/News'
import Blog from '../pages/Blog'
import NotFound from '../pages/NotFound'

const Mastertest = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<SignIn></SignIn>}></Route>
            <Route path='/home' element={<Dashboard></Dashboard>}></Route>
            <Route path='/dashboard' element={<Classrooms></Classrooms>}></Route>
            <Route path='/classrooms' element={<Classrooms></Classrooms>}></Route>
            <Route path='/assessments' element={<Assessments></Assessments>}></Route>
            <Route path='/store' element={<Store></Store>}></Route>
            <Route path='/calender' element={<Calender></Calender>}></Route>
            <Route path='/news' element={<News></News>}></Route>
            <Route path='/blog' element={<Blog></Blog>}></Route>
            <Route path='*' element={<NotFound></NotFound>}></Route>
        </Routes>
    </div>
  )
}

export default Mastertest