"use client"
import gsap from 'gsap'
import React, { useEffect } from 'react'
import Link from "next/link";
 
 function page() {

    useEffect(()=>{
      const tl = gsap.timeline()
        gsap.to("#yello",{
             x:500,
             rotation:2,
             borderRadius:'100%',
             scale:1,
             duration:1,
              
        } )
           
    },[])
   return (
     <div>
       <div className='mt-70 ml-50 bg-amber-400 w-20 h-20  ' id='yello' ></div>
     </div>
   )
 }
 
 export default page
 