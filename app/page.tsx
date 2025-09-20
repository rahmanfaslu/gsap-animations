"use client"
import Link from "next/link";
import React from "react";

function Page() {
  return (
    <div className="p-10">
      {/* Title */}
      <div className="text-6xl font-bold mt-10 text-white text-center">
        Gsap Animations
      </div>

      {/* Button List */}
      <div className="flex flex-col items-center gap-6 mt-20">
        <Link href="/GsapTo">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            gsap.to()
          </button>
        </Link>

        <Link href="/gsapfrom">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            gsap.from()
          </button>
        </Link>

        <Link href="/GsapFromTo">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            gsap.fromTo()
          </button>
        </Link>

        <Link href="/gsaptimeline">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            gsap.timeline()
          </button>
        </Link>

        <Link href="/scrolltriggering">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            ScrollTrigger
          </button>
        </Link>

        <Link href="/stagger">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            stagger
          </button>
        </Link>

        <Link href="/texttrigger">
          <button className="text-2xl bg-amber-300 w-52 h-14 rounded-2xl">
            text animation
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Page;
