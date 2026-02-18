import React from 'react'
import Counter from '../pages/Counter'




const HomeCounter = ({count,counterincrement,counterdecrement}) => {

  return (
    <div>
        <h1>Counter {count}</h1>
        
        <button onClick={counterincrement}>+</button>
         <button onClick={counterdecrement}>-</button>
      
         
        
        </div>
  )
}

export default HomeCounter

