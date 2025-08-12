import React from 'react'

const B = ({name,id,marks}) => {
  return (
            <>
            <table>
               <thead>
                  <tr>
                    <th>Name</th>
                    <th>ID</th>
                    <th>Marks</th>
                  </tr>
               </thead>
              <tbody>
                <tr>
                 <td>{name}</td>
                 <td>{id}</td>
                 <td>{marks}</td>
               </tr>
            </tbody>
          </table>
            </>
        )
  
}

export default B