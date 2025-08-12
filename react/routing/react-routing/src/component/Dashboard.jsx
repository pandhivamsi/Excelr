import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
        <h1>I am Dashboard</h1>
        <Link to='/dashboard/mobile'> Mobiles</Link>
        &nbsp;&nbsp;&nbsp;
        <Link to='/dashboard/shoes'> Shoes</Link>
        &nbsp;&nbsp;&nbsp;
        <Link to='/dashboard/laptops'>Laptop</Link>

        <Outlet></Outlet>
    </div>
  )
}

export default Dashboard