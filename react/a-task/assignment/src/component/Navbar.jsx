import React from 'react'
import Style from './nav.module.css'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
   <div className={Style.nav}>
        <section className={Style.navbar}>
            <aside className={Style.subNav}>
                <ol>
                    <li><Link to='/home'>home</Link></li>
                    <li><Link to='/about'>about</Link></li>
                    <li><Link to='/contact'>contact</Link></li>
                </ol>  
            </aside>
        </section>
        
    </div>
  )
}

export default Navbar