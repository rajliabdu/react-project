import React from 'react'
import Grandchild from './Grandchild'

function Child({textdata ,value}) {
  return (
    <div>
        
        <h4>Child</h4>
        <p>{textdata}</p>
         <Grandchild value={textdata} datapasstoGc=  {value}/>
        </div>
  )
}

export default Child
