import React from 'react'
import image from "../../assets/R.jpg"
const Product = ({name,price,onAdd,onRemove,totalItems,totalPrice}) => {
  return (
    <div style={{height:"400px",width:"200px",backgroundColor:"red",textAlign:"center",margin:"auto"}}>
        <div>
            <img src={image} width={200} alt="" />
            <img src="https://cdn.britannica.com/50/80550-050-5D392AC7/Scoops-kinds-ice-cream.jpg" alt="icecream"  width={150}/>
        <h2> Name:{name}</h2>
        <h3>Price:{ price}</h3>
       <button onClick={()=>onAdd(price)}>Add</button>
       <button onClick={()=>onRemove(price)}>Remove</button>
        </div>
         <h2>Shopping cart:{totalItems } total items</h2>
       
       <h3>Total{totalPrice.toFixed(2)}</h3>
     

        </div>
  )
}

export default Product