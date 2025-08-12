// import React from 'react'
// import { id } from './Comp1'
// const Comp3 = () => {
//   return (
//     <div>
//             <id.Consumer>
//                 {
//                     (id1) => {
//                     return(
//                         <h1>my id is {id1}</h1>
//                     )
//                 }
//                 }
//             </id.Consumer>
//     </div>
//   )
// }

// export default Comp3


//======================================================================
//other way
import React, { Fragment, useContext } from 'react'
import { id,arr } from './Comp1'
const Comp3 = () => {
    let id1= useContext(id)
    let arr1= useContext(arr)

  return (
    <div>
        <h1>my id is {id1}</h1>
        {
            arr1.map((value,index) =>{
                return(
                    <Fragment key={index}>
                        <li>{value}</li>
                    </Fragment>
                )
            })
        }
    </div>
  )
}

export default Comp3