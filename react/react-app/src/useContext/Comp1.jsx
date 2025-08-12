import React from 'react'
import Comp2 from './Comp2'
export let id = React.createContext()
export let arr = React.createContext()
const Comp1 = () => {
  return (
    <div>
        {
            <id.Provider value={100}>
                <arr.Provider value={[10,20,30,40]}>
                    <Comp2 />
                </arr.Provider>
            </id.Provider>
        }
    </div>
  )
}

export default Comp1