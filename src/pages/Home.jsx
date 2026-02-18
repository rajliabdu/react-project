import React from 'react'
import { useState } from 'react'
import Product from '../components/product/Product';

const Home = () => {
    const [totalItems, setTotalitems] = useState(0);
    const [totalPrice,setTotalPrice] =useState(0);
    const handleAdd = (price)=>{
    setTotalitems((totalItems)=> totalItems+1);
    setTotalPrice((prev)=>  Number((prev +price).toFixed(2)))

    }


        const handleRemove = (price) =>{
          
        
     setTotalitems((totalItems)=> totalItems <=0 ?0: totalItems -1)
     setTotalPrice((prev)=>Number(Math.max(prev-price,0).toFixed(2)))
        
    
      }


  return (
   
    <div>
      
         <Product   
    name="icecream"
     price={45.75}
     onAdd={handleAdd}
     onRemove={handleRemove}
     totalPrice={totalPrice}
     totalItems={totalItems}
/>
       
    
    </div>
  )
}

export default Home
