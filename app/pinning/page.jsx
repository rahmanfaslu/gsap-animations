"use client"

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

function Page() {
  const containerRef = useRef();

  useEffect(() => { 
    gsap.to(".red-box", {
      x: 200,
      rotation: 360,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".red-box",
        start: "top center",
        end: "+=400",
        pin: true,
        scrub: 1,  
        markers: true,
      },
    });
 
    gsap.to(".blue-box", {
      scale: 1.5,
      borderRadius: "50%",
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".blue-box",
        start: "top center",
        end: "+=400",
        pin: true,
        scrub: 1,
        markers: true,
      },
    });
 
    gsap.fromTo(
      ".green-box",
      { x: -200 }, 
      {
        x: 200,  
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".green-box",
          start: "top center",
          end: "+=400",
          pin: true,
          scrub: 1,
          markers: true,
        },
      }
    );
 
    gsap.to(".orange-box", {
      y: -100,
      ease: "elastic.out(1, 0.5)",
      scrollTrigger: {
        trigger: ".orange-box",
        start: "top center",
        end: "+=400",
        pin: true,
        scrub: 1,
        markers: true,
      },
    });
 
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="space-y-40 p-10">
      <div className="red-box pinning-div bg-red-600 w-40 h-40 flex items-center justify-center text-white text-lg">
        Red Box
      </div>
      <div className="blue-box pinning-div bg-blue-600 w-40 h-40 flex items-center justify-center text-white text-lg">
        Blue Box
      </div>
      <div className="green-box pinning-div bg-green-600 w-40 h-40 flex items-center justify-center text-white text-lg">
        Green Box
      </div>
      <div className="orange-box pinning-div bg-orange-600 w-40 h-40 flex items-center justify-center text-white text-lg">
        Orange Box
      </div>
    </div>
  );
}

export default Page;
