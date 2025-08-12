import React from 'react'

const Home = () => {
  return (
        <div id='nav'>
        <nav>
        <ul>
            <li><img src={img} height="60" width="130" /></li>
            <li><Link to='/dashboard'>Dashboard</Link></li>
            <li><Link to='/classrooms'>Classrooms</Link></li>
            <li><Link to='/assessments'>Assessments</Link></li>
            <li><Link to='/store'>Store</Link></li>
            <li><Link to='/calender'>Calender</Link></li>
            <li><Link to='/news'>News</Link></li>
            <li><Link to='/blog'>Blog</Link></li>
        </ul>
        </nav>
        <Outlet></Outlet>
    </div>
  )
}

export default Home