import React, { Component } from 'react'

 class Child extends Component {
  render() {
    return (
      <div>
        <h1>my name is {this.props.name} and {this.props.id}</h1>
      </div>
    )
  }
}
Child.defaultProps = {
    name : "Tharun",
    id:102
}
export default Child
