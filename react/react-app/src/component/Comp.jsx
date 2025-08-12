import React from "react";

class Comp extends React.Component
{
    render(){
        return(
        <>
        {
            React.createElement("h1",null,"hello")
        }
        {
            React.createElement("ol",{id:"test"},React.createElement("li",null,"test"))
        }
        </>
    )
    }
}

export default Comp