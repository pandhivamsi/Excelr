import React from 'react'
import img from '../assets/excelr_logo.png'
import Style from './nav.module.css'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className={Style.nav}>
        <section className={Style.navbar}>
            <div>
                <img src={img} alt="" />
            </div>
            <aside className={Style.subNav}>
                <ol>
                    <li><Link to='/dashboard'>dashboard</Link></li>
                    <li><Link to='/classroom'>classroom</Link></li>
                    <li><Link to='/assessments'>assessments</Link></li>
                    <li><Link to='/store'>store</Link></li>
                    <li><Link to='/calender'>calender</Link></li>
                    <li><Link to='/news'>news</Link></li>
                    <li><Link to='/blog'>blog</Link></li>
                </ol>  
            </aside>
        </section>
        
    </div>
  )
}

export default Navbar