
import React from 'react'
import Child from './Child'

const Parent = () => {
const text =" iam from parent component"
const string="prop driiling"
  return (
    <div>
        <h1>Parent</h1>

        <Child textdata={text} value={string}  />
        </div>
  )
}

export default Parent
