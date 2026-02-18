
import React from 'react'
import HomeCounter from '../components/HomeCounter';
import { useState } from 'react'
const Counter = () => {
    const [count ,setCount]=useState(0);
  const handleIncrement = () =>{
    setCount(count => count+1)
  }
  const handleDecrement = () =>{
    setCount(count => count-1)
  }
  return (
    <div>
       
        <HomeCounter count={count}
        counterincrement={handleIncrement}
        counterdecrement={ handleDecrement}/>
        </div>
  )
}

export default Counter

