 
"use client"

import React, { useEffect, useRef } from 'react'
import { gsap } from "gsap";

import Link from "next/link";
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger);

function page() {
    const scrollRef=useRef();
    useEffect(()=>{
        const boxes=gsap.utils.toArray
        (scrollRef.current.children);

        boxes.forEach((box)=>{ 
            gsap.to(box,{
                x:150,
                rotation:360,
                borderRadius:'100%',
                scale:1.5,
                scrollTrigger:{
                    trigger:box,
                    start:'bottom, bottom',
                    end:'top 10%',
                    scrub:true,
                },
                ease:'power1.inOut'
            })                                                          
        })
    },[{scope:scrollRef}])
  return (
    <div ref={scrollRef}>
      <div className='pink-box w-30 h-30 mt-100 ml-50 bg-pink-500'></div>
      <div className='orange-box w-30 h-30 mt-50 ml-50 bg-orange-500'></div>
       
    </div>
  )
}

export default page


