'use client';

import { useLayoutEffect, useRef } from 'react';

import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { BavariaSample } from '@/assets/images';

const works = [
  {
    title: 'Design',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, voluptatum.',
  },
  {
    title: 'Development',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, voluptatum.',
  },
  {
    title: 'Branding',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, voluptatum.',
  },
];

export const OurServices = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Register Plugins
  useLayoutEffect(() => {
    if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

    return () => {};
  }, []);

  // Animation
  useGSAP(
    () => {
      const wrapper = wrapperRef.current;

      if (!wrapper) return;

      const slides = gsap.utils.toArray<gsap.DOMTarget>('.anim-slider-item');

      gsap.fromTo(
        slides,
        {
          // xPercent: 0,
          // rotateY: 64,
          rotateY: 64,
          scale: 0.7,
          // transform: 'rotate3d(0, 10, 0, -90deg)',
          // transformOrigin: '50% 50%',
          // ease: 'sine.out',
          // scrollTrigger: {
          //   trigger: wrapper,
          //   pin: true,
          //   scrub: 1,
          //   snap: 1 / (slides.length - 1),
          //   end: () => '+=' + wrapper.offsetWidth,
          //   markers: true,
          // },
        },
        {
          xPercent: -100 * (slides.length - 1),
          rotateY: -64,
          translateZ: -150,
          scale: 1,
          // transform: 'rotate3d(0, 0, 0, 0deg)',
          transformOrigin: '50% 50%',
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            snap: 1 / (slides.length - 1),
            end: () => '+=' + wrapper.offsetWidth,
          },
          // scrollTrigger: {
          //   trigger: wrapper,
          //   pin: true,
          //   scrub: 1,
          //   snap: 1 / (slides.length - 1),
          //   end: () => '+=' + wrapper.offsetWidth,
          //   markers: true,
          // },
        }
      );

      // slides.forEach((slide, i) => {
      //   const timeline = gsap.timeline({
      //     scrollTrigger: {
      //       trigger: slide,
      //       start: 'top 80%',
      //       scrub: true,
      //       anticipatePin: 1,
      //       // pin: containerRef.current as gsap.DOMTarget,
      //       // pin: wrapper as any,
      //       // pin: slides as any,

      //       // markers: true,
      //     },
      //   });

      //   timeline
      //     .from(slide, {
      //       duration: 0.5,
      //       scale: 0.8,
      //       opacity: 0,
      //       translateX: '200vw',
      //       skewY: '2.5deg',
      //     })
      //     .to(slide, {
      //       scale: 1,
      //       opacity: 1,
      //       translateX: 0,
      //       skewY: '-2.5deg',
      //     })
      //     .to(slide, {
      //       opacity: 0,
      //       translateX: '-100vw',
      //       skewY: '-2.5deg',
      //     });
      // });
    },
    { scope: wrapperRef, dependencies: [wrapperRef.current], revertOnUpdate: true }
  );

  return (
    <section id='our-work' className='min-h-screen w-screen relative gray_grad'>
      <h2
        className={`
          sticky pt-20 top-0 z-0
          w-full text-center
          font-light font-denton 
          text-white text-7xl 
          2xl:text-8xl
        `}
      >
        This is what we do
      </h2>
      <div
        ref={containerRef}
        className={`
        text-white
        anim-slider-container overflow-hidden
        min-h-screen w-screen relative
        `}
      >
        <div
          ref={wrapperRef}
          className={`
          anim-slider-wrapper 
          h-fit w-[800vw] flex flex-wrap
          text-left font-storiFontV2 relative 
          `}
        >
          {/* Spacer */}
          <div
            className='anim-slider-item flex items-center justify-center w-[100vw] h-screen p-5 shrink-0'
            // className='anim-slider-item w-[480px] h-[300px] p-20 rounded-xl mb-5 bg-white text-black'
          />

          {/* List */}
          {works.map((_, i) => (
            <div
              key={`work-${i}`}
              className='anim-slider-item flex items-center justify-start w-screen h-screen p-5 shrink-0 lg:w-[50vw]'
              // className='anim-slider-item w-[480px] h-[300px] p-20 rounded-xl mb-5 bg-white text-black'
            >
              <div
                style={{
                  marginTop: i % 2 === 0 ? 200 : -300,
                  maxWidth: i % 2 === 0 ? 720 : 320,
                }}
                className='w-full bg-transparent text-black rounded-2xl aspect-video overflow-hidden z-20'
              >
                <img src={BavariaSample.src} className='w-full h-full object-cover' />
                {/* <h3>{work.title}</h3>
              <p>{work.description}</p> */}
              </div>
            </div>
          ))}

          {/* Spacer */}
          <div
            className='anim-slider-item flex items-center justify-center w-[100vw] h-screen p-5 shrink-0'
            // className='anim-slider-item w-[480px] h-[300px] p-20 rounded-xl mb-5 bg-white text-black'
          />
        </div>
      </div>
    </section>
  );
};
