import React from 'react'
import image1 from '../assets/image1.avif'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";

function Card({name,image,id,price,type}) {
  return (
    <div className='main-cart'
    style={{width:"300px", height:"400px", backgroundColor:"white",
                 padding:"10px", borderRadius:"5px", display:"flex",
                 flexDirection:"column", gap:"10px"}}>
      <div style={{width:"100%", height:"60%", overflow:"hidden",
                   borderRadius:"5px"}}>
            <img src={image} alt="" style={{height:"100%",width:"100%",objectFit:"container"}} />
      </div>
      <div style={{fontWeight:"bold", fontSize:"20px"}}>{name}</div>
      <div style={{width:"100%", display:"flex",justifyContent:"space-between",
                  alignItems:'center', color:"green", fontWeight:"bold",fontSize:"15px"
      }}>
        <div>Rs {price}/-</div>
        <div style={{color:"green"}}>
            {type==="veg" ? <LuLeafyGreen/> : <GiChickenOven />}
            <span> </span>
            <span>{type}</span>
        </div>
      </div>
      <button className='add-btn'
       style={{width:"100%",padding:"15px",border:"none", borderRadius:"5px"}}>Add To Dish</button>
    </div>
  )
}

export default Card
