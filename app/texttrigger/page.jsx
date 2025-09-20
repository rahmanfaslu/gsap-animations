 "use client"
 import React, { useEffect } from 'react'
 import gsap from 'gsap'
import Link from "next/link";
 
 function page() {
    useEffect(()=>{
        gsap.to('#text',{
            ease:'power1.inOut',
            opacity:1,
            y:0,
        })
        gsap.fromTo('.para',{
            opacity:0,
            y:20,

        },{
            opacity:1,
            y:0, 
            stagger:0.5,
            
        })
    },[])
   return (
     <div>
       <h1 id='text' className='text-5xl mt-10 ml-30 opacity-0'>Gsap text effects</h1>
       <p className='para  mt-10 ml-30 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,<br></br>
         quasi laborum cupiditate autem ab adipisci voluptas unde officiis quis. Eius, minus. Esse, maxime
          ipsam eligendi nemo maiores earum expedita obcaecati.</p>

          <p className='para  mt-10 ml-30 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,<br></br>
         quasi laborum cupiditate autem ab adipisci voluptas unde officiis quis. Eius, minus. Esse, maxime
          ipsam eligendi nemo maiores earum expedita obcaecati.</p>

          <p className='para  mt-10 ml-30 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,<br></br>
         quasi laborum cupiditate autem ab adipisci voluptas unde officiis quis. Eius, minus. Esse, maxime
          ipsam eligendi nemo maiores earum expedita obcaecati.</p>

          <p className='para  mt-10 ml-30 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,<br></br>
         quasi laborum cupiditate autem ab adipisci voluptas unde officiis quis. Eius, minus. Esse, maxime
          ipsam eligendi nemo maiores earum expedita obcaecati.</p>

          <p className='para  mt-10 ml-30 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,<br></br>
         quasi laborum cupiditate autem ab adipisci voluptas unde officiis quis. Eius, minus. Esse, maxime
          ipsam eligendi nemo maiores earum expedita obcaecati.</p>
     </div>
   )
 }
 
 export default page
 