'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const OrangeQuote = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const floatingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Staggered Text Reveal
      gsap.from(textLinesRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.5,
      });

      // Floating Animation
      gsap.to(floatingRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id='quote'
      className={`
        min-h-screen w-screen 
        relative flex flex-col 
        items-center justify-center 
        bg-white p-10 
        text-center font-denton 
        font-light 
        text-black text-7xl 
        xl:text-8xl 2xl:text-[160px]
      `}
    >
      <div className='flex flex-col justify-center pb-32 md:pb-0'>
        <span ref={el => { textLinesRef.current[0] = el; }} className="inline-block">
          Buentipo is a <i className='font-denton-italic'> fiercely tuned</i>
        </span>
        <span ref={el => { textLinesRef.current[1] = el; }} className="inline-block">
          <i className='font-denton-italic'>romance</i> between culture
        </span>
        <span ref={el => { textLinesRef.current[2] = el; }} className="inline-block">and modern narrative</span>
      </div>

      {/* Floating */}
      <div
        ref={floatingRef}
        className='
              absolute
              mt-12 
              text-center
              font-sf-mono 
              text-sm 
              sm:text-base 
              text-black/80 
              px-10
              sm:mt-16 
              md:text-left 
              bottom-20 md:left-20
              2xl:bottom-20 2xl:left-32
            '
      >
        {/* <div className='absolute font-sf-mono text-lg flex flex-col tracking-normal text-left bottom-20 left-20 gap-1 2xl:bottom-20 2xl:left-32'> */}
        <span>WE ARE A POLI-CULTURAL AGENCY </span>
        <span>BASED ON PLANET EARTH</span>
      </div>
    </section>
  );
};
