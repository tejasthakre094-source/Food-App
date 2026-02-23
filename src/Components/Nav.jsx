import React, { useState } from 'react'
import { IoFastFoodSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";

function Nav() {
  return (
    <div className='nav-bar'>
      <div className='food-icon'>
        <IoFastFoodSharp size={30} color='green' />
      </div>
      <form style={{width:"70%", height:"60px", backgroundColor:"white",
                   display:"flex", alignItems:"center",padding:"20px", gap:"10px",
                   borderRadius:"5px", boxShadow:"2px 2px 5px grey"
      }}>
        <FaSearch size={20} color='green'/>
        <input type="text" placeholder='Search Items...'
               style={{width:"100%", outline:"none", border:"none",  //input
                      fontWeight:"bold",fontSize:"15px"
         }}/>
      </form>
      <div className='cart-icon' style={{position:"relative"}}>
        <span style={{position:"absolute", top:"0", right:"10%",
                     color:"green", fontWeight:"bold"}}>
                      0
                     </span>
        <LuShoppingBag size={30} color='green'/>
          
          <div className='sidebar'></div>
      </div>
    </div>
  )
}

export default Nav
