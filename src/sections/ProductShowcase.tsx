"use client"

import Image from "next/image";
import productShowcase from "@/assets/product-image.png"
import pyramidImage from "@/assets/pyramid.png";
import tubeImage from "@/assets/tube.png";
import {motion, useScroll, useTransform} from "framer-motion";
import { useRef } from "react";

export const ProductShowcase = () => {
  const showcaseRef = useRef(null);

  const {scrollYProgress} = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start']
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section ref={showcaseRef} className="bg-gradient from-[#FFFFFF] to-[#D2DCFF] py-24 overflow-x-hidden">
      <div className="container">
        <div className="max-w-[540px] mx-auto">
          <div className="flex justify-center">
            <div className="tag">Boost your productivity</div>
          </div>
          <h1 className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter bg-gradient-to-b from-black to-[#001E80] text-transparent bg-clip-text mt-4">A more effective way to track progress</h1>
          <p className="text-center text-[22px] leading-[30px] tracking-tight text-[#010D3E] mt-5">
            Effortlessy turn your ideas into a fully functional, responsive, SaaS website in just minutes with this template.
          </p>
        </div>
        <div className="relative">
          <Image
            src={productShowcase}
            alt="Product showcase"
            className=""
          />
          <motion.img 
            src={pyramidImage.src}
            height={262}
            width={262}
            alt="Pyramid image"
            className="hidden md:block md:absolute -top-32 -right-36"
            style={{
              translateY: translateY
            }}
          />
          <motion.img  
            src={tubeImage.src}
            width={248}
            height={248}
            alt="Tube image"
            className="hidden md:block md:absolute bottom-24 -left-36"
            style={{
              translateY: translateY
            }}
          />
        </div>
      </div>
    </section>
  )
};
