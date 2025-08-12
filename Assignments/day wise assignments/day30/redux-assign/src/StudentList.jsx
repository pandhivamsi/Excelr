import React, { useEffect, useState,lazy,Suspense } from 'react'
import './loader.css'
// import Details from './Details.jsx';
import { FaPlay } from "react-icons/fa";


const StudentList = () => {
const LazyDetails = lazy(() => import('./Details.jsx'));
let [state,setState] = useState(false)

// let handleLoad = ()=>{
//     setState(true)
// }
    
  return (
    <div >
        <div className='border'>
        <h3 style={{paddingTop:"12px"}}>Student List</h3>
        {state && <Suspense>
            <LazyDetails/>
            </Suspense>}
    </div>
    <div>
        <button onClick={()=>setState(true)}><FaPlay fill='blue' style={{border:"transparent"}}/></button>
    </div>
    </div>
  )
}

export default StudentList