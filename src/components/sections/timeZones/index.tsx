'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import { Clock } from '@/components/ui/clock';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface City {
  name: string;
  timezone: string;
}

const CITIES: City[] = [
  { name: 'Miami', timezone: 'America/New_York' },
  { name: 'México', timezone: 'America/Mexico_City' },
  { name: 'Panamá', timezone: 'America/Panama' },
  { name: 'Bogotá', timezone: 'America/Bogota' },
  { name: 'Caracas', timezone: 'America/Caracas' },
  { name: 'Lima', timezone: 'America/Lima' },
  { name: 'Santiago', timezone: 'America/Santiago' },
  { name: 'Madrid', timezone: 'Europe/Madrid' },
  { name: 'Londres', timezone: 'Europe/London' },
];

const DEFAULT_CITY = CITIES.find(city => city.name === 'Bogotá')!;

export const TimeZonesShowcase: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [hoveredCity, setHoveredCity] = useState<City>(DEFAULT_CITY);

  const containerRef = useRef<HTMLElement>(null);
  const citiesRef = useRef<HTMLDivElement>(null);

  // Use useMemo to memoize the interval setup
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup function to clear interval
    return () => clearInterval(timer);
  }, []); // Empty dependency array ensures effect runs only once

  useGSAP(() => {
    gsap.from(citiesRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  }, { scope: containerRef });

  // Memoize city rendering to prevent unnecessary re-renders
  const renderCityGroups = useMemo(() => {
    const cityGroups = [CITIES.slice(0, 3), CITIES.slice(3, 6), CITIES.slice(6, 9)];

    return cityGroups.map((group, groupIndex) => (
      <div
        key={`city-group-${groupIndex}`}
        className='flex flex-col flex-wrap justify-center gap-5 md:flex-row lg:flex-nowrap'
      >
        {group.map(city => (
          <span
            key={city.name}
            className='
              cursor-pointer 
              transition-all 
              duration-150 
              ease-out 
              hover:opacity-80 
              hover:scale-95 
              text-center 
              w-full mx-1
              md:w-auto
              2xl:mx-2
              last:mb-5 sm:last:mb-0
            '
            onMouseEnter={() => setHoveredCity(city)}
            onMouseLeave={() => setHoveredCity(DEFAULT_CITY)}
          >
            {city.name}
          </span>
        ))}
      </div>
    ));
  }, []);

  return (
    <section
      ref={containerRef}
      id='clock'
      className={`
        min-h-screen 
        w-screen
        relative
        flex 
        items-center 
        justify-center 
        bg-black 
        overflow-x-hidden
        px-10 py-10
        sm:px-6 sm:pt-20
        lg:px-8 lg:pt-0
      `}
    >
      <div className='w-full max-w-8xl mx-auto pt-0 py-16 md:py-24 md:pt-0'>
        <div className='w-full flex flex-col items-center'>
          {hoveredCity && (
            <div className='mb-8'>
              <Clock time={currentTime} timezone={hoveredCity.timezone} />
            </div>
          )}

          <div
            ref={citiesRef}
            className='
              relative 
              w-full 
              overflow-hidden 
              gap-2 
              py-3
              text-center 
              font-denton 
              text-5xl 
              pb-20
              md:text-7xl md:pb-0
              xl:text-8xl 
              2xl:text-[160px]
              font-light 
              text-white 
            '
          >
            {renderCityGroups}
          </div>
        </div>
      </div>

      {/* Floating */}
      <div
        className='
              absolute
              mt-12 
              text-center
              font-sf-mono 
              text-sm 
              text-white/80 
              px-10
              sm:mt-16 sm:text-base
              md:text-left 
              bottom-20 md:left-20
              2xl:bottom-20 2xl:left-32
            '
      >
        PLACES ON EARTH WHERE INSPIRATION AND GREAT
        <br />
        WORK ARE FUELED
        <br />
        BY THE POWER OF BEING GOOD PEOPLE.
      </div>
    </section>
  );
};
