import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Notfound from './pages/Notfound'
import Blog from './pages/Blog'
import Calender from './pages/Calender'
import Store from './pages/Store'
import Assessments from './pages/Assessments'
import Classroom from './pages/Classroom'
import News from './pages/News'

const App = () => {
  return (
    <div>
     <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Login></Login>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/classroom' element={<Classroom></Classroom>}></Route>
          <Route path='/assessments' element={<Assessments></Assessments>}></Route>
          <Route path='/store' element={<Store></Store>}></Route>
          <Route path='/calender' element={<Calender></Calender>}></Route>
          <Route path='/news' element={<News></News>}></Route>
          <Route path='/blog' element={<Blog></Blog>}></Route>
          <Route path='/notfound' element={<Notfound></Notfound>}></Route>
        </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App