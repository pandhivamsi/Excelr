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

const Master = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<SignIn></SignIn>}></Route>
            <Route path='/dashboard' element={<Dashboard></Dashboard>}>
                <Route path='/dashboard/classrooms' element={<Classrooms></Classrooms>}></Route>
                <Route path='/dashboard/assessments' element={<Assessments></Assessments>}></Route>
                <Route path='/dashboard/store' element={<Store></Store>}></Route>
                <Route path='/dashboard/calender' element={<Calender></Calender>}></Route>
                <Route path='/dashboard/news' element={<News></News>}></Route>
                <Route path='/dashboard/blog' element={<Blog></Blog>}></Route>
            </Route>
            <Route path='*' element={<NotFound></NotFound>}></Route>
        </Routes>
    </div>
  )
}

export default Master