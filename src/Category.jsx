import React from 'react';
import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { MdFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
export const Categeories=[
    {
        id:1,
        name:"All",
        icon:<TiThSmall style={{color:"green", height:"60px", width:"60px"}} />
        
        
    },
    {
        id:2,
        name:"breakfast",
        icon:<MdOutlineFreeBreakfast style={{color:"green" , height:"60px", width:"60px"}}/>
    },
    {
        id:3,
        name:"soups",
        icon:<LuSoup style={{color:"green" , height:"60px", width:"60px"}}/>
    },
    {
        id:4,
        name:"pasta",
        icon:<CiBowlNoodles style={{color:"green" , height:"60px", width:"60px"}}/>
    },
    {
        id:5,
        name:"main_course",
        icon:<MdFoodBank style={{color:"green" , height:"60px", width:"60px"}}/>

    },
    {
        id:6,
        name:"pizza",
        icon:<GiFullPizza style={{color:"green" , height:"60px", width:"60px"}}/>

    },
    {
        id:7,
        name:"burger",
        icon:<GiHamburger style={{color:"green" , height:"60px", width:"60px"}}/>
    },
]
