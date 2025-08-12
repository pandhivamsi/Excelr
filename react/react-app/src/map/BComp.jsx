import React from 'react'

const BComp = (props) => {
    let itr = props.map
  return (
    <div>
        <table border="1px solid">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
            </thead>
            <thead>
                {
                    itr.map((value)=>{
                        return(
                        <tr key={value.id}>
                            <td>{value.name}</td>
                            <td>{value.role}</td>
                            <td><button>edit</button></td>
                            <td><button>delete</button></td>
                        </tr>
                        )
                    })
                }
            </thead>
        </table>
    </div>
  )
}

export default BComp