"use client"

import ArrowRight from "@/assets/arrow-right.svg";
import starIcon from "@/assets/star.png";
import springIcon from "@/assets/spring.png";
import Image from "next/image";
import {motion, useScroll, useTransform} from "framer-motion";
import { useRef } from "react";

export const CallToAction = () => {
  const footerRef = useRef(null);

  const {scrollYProgress} = useScroll({
    target: footerRef,
    offset: ['start end', 'end start']
  });


  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  return (
    <section ref={footerRef} className="py-24 bg-gradient-to-b from-white to-[#D2DCFF] mt-flex flex-col items-center justify-center md:overflow-x-clip">
      <div className="container">
        <div className="relative section-head">
          <h2 className="section-heading mt-2">Sign up for free today</h2>
          <p className="section-description mt-5">Celebrate the joy of accomplishment with an app designed to track your progress and motivate your efforts.</p>


          {/** Icons on the right and left */}
          <motion.img
            src={starIcon.src}
            alt="Star icon"
            width={360}
            height={360}
            className="absolute -top-[137px] -left-[350px] hidden md:flex"
            style={{
              translateY: translateY
            }}
          />
          <motion.img
            src={springIcon.src}
            alt="Spring icon"
            width={360}
            height={360}
            className="absolute -top-[19px] -right-[331px] hidden md:flex"
            style={{
              translateY: translateY
            }}
          />

        </div>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button className="btn btn-primary">Get for free</button>
          <button className="btn btn-text gap-1">
            <span>Learn more</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
};
