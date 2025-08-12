import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './webclone/globally.css'
import ClassBasedComp from './component/ClassBasedComp'
import FunBasedComp from './component/FunBasedComp'
import Comp from './component/Comp'
import A from './props/A'
// import Parent from './props/Parent'
// import Comp1 from './props-drilling/Comp1'
import Parent from './defaultProps/Parent'
import State from './state/State'
import IncreDecre from './state/IncreDecre'
import Login from './condition-rendering/Login'
import Video from './condition-rendering/Video'
import Header from './webclone/Header'
import AComp from './map/AComp'
import Content from './webclone/Content'
import Footer from './webclone/Footer'
import UseRef from './useRef/UseRef'
import Controlled from './controlled/Controlled'
import UnControlled from './controlled/UnControlled'
import CompB from './HOD/CompB'
import CompC from './HOD/CompC'
import Child1 from './HOD/Child1'
import UseEffect from './useEffect/UseEffect'
import RandomImage from './Assignments/RandomImage'
// import CompA from './HOD/CompA'
import Comp1 from './useContext/Comp1'
import Axios from './axios/Axios'



function App() {
  return (
    <div>
    {/* <ClassBasedComp/> */}
    {/* <FunBasedComp/> */}
    {/* <Comp/> */}
     {/* <A/> */}
    {/* <Parent/>  */}
    {/* <Comp1 /> */}
    {/* <Parent/> */}
    {/* <State/> */}
    {/* <IncreDecre /> */}
    {/* <Login login={true}/> */}
    {/* <Video/> */}
    {/* <Header /> */}
    {/* <Content/> */}
    {/* <Footer/> */}
    {/* <AComp/> */}
    {/* <UseRef/> */}
    {/* <Controlled/> */}
    {/* <UnControlled/> */}
    {/* <CompB /> */}
    {/* <CompC /> */}
    {/* <Child1/> */}
    {/* <UseEffect/> */}
    {/* <RandomImage/> */}
    {/* <Comp1/> */}
    <Axios/>
    </div>
  )
}

export default App
