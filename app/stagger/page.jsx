"use client"
import gsap from 'gsap'
import React, { useEffect } from 'react'
import Link from "next/link";

function page() {
    useEffect(()=>{
        gsap.to('.stagger',{
            y:250,
            rotation:360,
            repeat:-1,
            yoyo:true,
            stagger:1,
            duration:1, 
        })
    },[])
  return (
    <div className='flex gap-5 mt-10 ml-100'>
      <div className=' stagger w-20 h-50 bg-amber-50 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-100 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-100 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-100 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-200 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-300 rounded-2xl'></div> 
      <div className='   stagger w-20 h-50 bg-amber-400 rounded-2xl'></div> 
    </div>
  )
}

export default page
