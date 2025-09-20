"use client"
import React, { useEffect } from 'react' 
import { gsap } from "gsap";
import Link from "next/link";

function page() {
    const handleClick= ()=>{
     
         gsap.fromTo('#button',{
            x:200,
            duration:1,
         },{
             x:0,
             duration:1,
         }
        )
    };
  return (
    <div>
      <button className=' bg-amber-300 mt-10 ml-20 w-40 h-20 rounded-4xl' id='button' 
      onClick={handleClick}
      >click</button>
    </div>
  )
}

export default page
