
import React from 'react'

const Grandchild = ({value,datapasstoGc}) => {
  return (
    <div>
        <h3>Grandchild</h3>
        <p>{value}</p>
        <p>{datapasstoGc}</p>
        </div>
  )
}

export default Grandchild