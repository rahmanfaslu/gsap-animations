"use client"
import gsap from 'gsap'
import React, { useEffect } from 'react'
 
 function page() {

    useEffect(()=>{
      const tl = gsap.timeline()
        gsap.fromTo("#yello",{
             x:300,
             rotation:2,
             borderRadius:0,
             scale:1,
             duration:5,
        },{
             x:900,
             rotation:300,
             borderRadius:100,
             scale:1,
             duration:2,
             ease: 'back.inOut'
            }) 
          
    },[])
   return (
     <div
        className="mt-20 ml-20 bg-amber-400 w-20 h-20"
        id="yello"
      ></div>
   )
 }
 
 export default page
 