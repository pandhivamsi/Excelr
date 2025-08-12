import React from 'react'
import { useSelector,useDispatch, connect } from 'react-redux'
import cakeAction from '../redux/cakeAction'

const CakeComponent = () => {
    let nuOfCakes = useSelector(state => state.noOfCakes)
    let dispatch = useDispatch()
  return (
    <div>
        <h1>numberOfCakes = {nuOfCakes}</h1>
        <button onClick={()=>{dispatch(cakeAction())}}>click</button>
    </div>
  )
}
export default CakeComponent

// const CakeComponent = (props) =>{
//     return(
//         <div></div>
//     )
// const mapStateToProps = (state) => ({
//     state:state.noOfCakes
// });

// const mapDispatchToProps = {
//     dispatch : dispatch(cakeAction())
// };
// }

// export default connect(mapStateToProps, mapDispatchToProps)(CakeComponent);
