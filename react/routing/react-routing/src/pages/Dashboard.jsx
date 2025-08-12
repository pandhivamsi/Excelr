import React from 'react'
import img from '../assets/excelr_logo.png'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <>
    <div id='nav'>
        <nav>
        <ul>
            <li><img src={img} height="60" width="130" /></li>
            <li><Link to='/dashboard'>Dashboard</Link></li>
            <li><Link to='/dashboard/classrooms'>Classrooms</Link></li>
            <li><Link to='/dashboard/assessments'>Assessments</Link></li>
            <li><Link to='/dashboard/store'>Store</Link></li>
            <li><Link to='/dashboard/calender'>Calender</Link></li>
            <li><Link to='/dashboard/news'>News</Link></li>
            <li><Link to='/dashboard/blog'>Blog</Link></li>
        </ul>
        </nav>
        <Outlet></Outlet>
    </div>
    </>
  )
}

export default Dashboard