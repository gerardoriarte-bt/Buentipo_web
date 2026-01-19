'use client';

import { useEffect, useState } from 'react';

import { Clock } from '@/components/ui/clock';

interface City {
  name: string;
  timezone: string;
}

const cities: City[] = [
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

const defaultCity = cities.find(city => city.name === 'Bogotá')!;

export const TimeZonesShowcase = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hoveredCity, setHoveredCity] = useState<City>(defaultCity);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`
        min-h-screen w-screen flex items-center justify-center 
        blue_grad overflow-hidden
        animate__animated animate__fadeIn animate__faster
      `}
    >
      <div className='w-full mx-auto p-10 py-32 md:py-0'>
        <div className='w-full flex flex-col items-center overflow-hidden'>
          {hoveredCity && <Clock time={currentTime} timezone={hoveredCity.timezone} />}

          <div className='relative w-full overflow-hidden gap-2 text-center font-ivy-light text-6xl font-light text-white pt-20 sm:text-7xl md:text-8xl'>
            <div className='flex flex-col flex-wrap justify-center gap-5 md:flex-row lg:flex-nowrap'>
              {cities.slice(0, 3).map(city => (
                <span
                  key={city.name}
                  className='cursor-pointer transition-all duration-150 ease-out hover:opacity-80 hover:scale-95'
                  onMouseEnter={() => setHoveredCity(city)}
                  onMouseLeave={() => setHoveredCity(defaultCity)}
                >
                  {city.name}
                </span>
              ))}
            </div>
            <div className='flex flex-col flex-wrap justify-center gap-5 md:flex-row lg:flex-nowrap'>
              {cities.slice(3, 6).map(city => (
                <span
                  key={city.name}
                  className='cursor-pointer transition-all duration-150 ease-out hover:opacity-80 hover:scale-95'
                  onMouseEnter={() => setHoveredCity(city)}
                  onMouseLeave={() => setHoveredCity(defaultCity)}
                >
                  {city.name}
                </span>
              ))}
            </div>
            <div className='flex flex-col flex-wrap justify-center gap-5 md:flex-row lg:flex-nowrap'>
              {cities.slice(6, 9).map(city => (
                <span
                  key={city.name}
                  className='cursor-pointer transition-all duration-150 ease-out hover:opacity-80 hover:scale-95'
                  onMouseEnter={() => setHoveredCity(city)}
                  onMouseLeave={() => setHoveredCity(defaultCity)}
                >
                  {city.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className='mt-16 text-center font-sf-mono text-lg text-white/80'>
          ES UN HECHO ESTABLECIDO HACE DEMASIADO TIEMPO QUE UN LECTOR SE DISTRAERÁ
          <br />
          CON EL CONTENIDO DEL TEXTO DE UN SITIO MIENTRAS QUE MIRA SU DISEÑO.
        </div>
      </div>
    </div>
  );
};
