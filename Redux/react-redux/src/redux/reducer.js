import { CAKE_TYPE } from "./cakeType"

let initialValue = {
    noOfCakes : 10
}
const reducer = (state =initialValue,action)=>{
    switch(action.type)
    {
        case  CAKE_TYPE :
            return {noOfCakes : state.noOfCakes-1}
        default :
            return state;
    }
}

export default reducer