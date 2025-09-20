

"use client"
import gsap from 'gsap'
import React, { useEffect } from 'react'
import Link from "next/link";
 
 function page() {

    useEffect(()=>{
      const tl = gsap.timeline()
        tl.to('#yello',{
            x:700,
            rotation:2,
            duration:1,
          
          },)
          tl.to('#yello',{
            y:700,
            rotation:20,
            scale:2,
            duration:1,
          
          })
          tl.to('#yello',{
            y:-300,
            rotation:-20,
            scale:2,
            duration:1,
          })
          tl.to('#yello',{
            x:0, 
            scale:2,
            rotation:0,
            duration:1,
          })
           
    },[])
   return (
     <div>
       <div className='mt-70 ml-50 bg-amber-400 w-20 h-20  ' id='yello' ></div>
     </div>
   )
 }
 
 export default page
 