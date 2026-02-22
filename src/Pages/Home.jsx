import React, { useState } from 'react'
import Nav from '../Components/Nav'
import {Categeories} from '../Category.jsx'
import Card from '../Components/Card.jsx'
import {food_items} from '../foodsImages.js'
import { RxCrossCircled } from "react-icons/rx";

function Home() {
  let [cat , setCat] = useState(food_items) //// State for category filtering

  function filter(category){// Function to filter by category
    if(category==="All"){
      setCat(food_items)
    }else{
      let newList = food_items.filter((item)=>(item.food_category===category)) 
      setCat(newList)
    }
  }
  

  return (
    <div className='home'>
      <Nav/>
      <div style={{display:"flex", justifyContent:"center",
                   alignItems:"center", gap:"20px", width:"100%"}}>
        {Categeories.map((item)=>(
          <div className='category' style={{height:"150px", width:"150px",
                       display:"flex", flexDirection:"column",alignItems:"start",
                       gap:"20px", justifyContent:"center", padding:"20px",fontWeight:"bold",
                       fontSize:"20px",borderRadius:"5px", boxShadow:"2px 2px 5px grey",
                      }} onClick={()=>filter(item.name)}>
            {item.icon}
            {item.name}
          </div>
        ))}
      </div>
      <div style={{width:"100%", display:"flex", gap:"20px", padding:"20px",
                  justifyContent:"center", alignItems:"center",flexWrap:"wrap", paddingBottom:"40px"}}>


        {
          cat.map((item) => (
    <Card
      key={item.id}
      name={item.food_name}
      image={item.food_image}
      price={item.price}
      id={item.id}
      type={item.food_type}
    />
  ))}            
      </div>
    </div>
      
    
  )
}

export default Home
