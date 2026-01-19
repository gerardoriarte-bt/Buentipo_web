'use client';

import { useBreakpoints } from '@/hooks';
import { toZonedTime } from 'date-fns-tz';

interface AnalogClockProps {
  time: Date;
  timezone: string;
}

export function Clock({ time, timezone }: AnalogClockProps) {
  const { showComponent: isDesk } = useBreakpoints(1024);

  const zonedTime = toZonedTime(time, timezone);
  const hours = zonedTime.getHours() % 12;
  const minutes = zonedTime.getMinutes();

  const hourRotation = (hours + minutes / 60) * 30;
  const minuteRotation = minutes * 6;

  return (
    <div className='relative flex flex-col justify-center items-center h-16 w-16 rounded-full border border-white lg:w-24 lg:h-24'>
      <div className='absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-md -translate-y-1/2 origin-bottom bg-white'></div>

      <div
        className='absolute h-3.5 w-px rounded-md origin-bottom bg-white transition-all duration-150 ease-out lg:h-5'
        // style={{ transform: `translateY(calc(-50% - 9.3px)) rotate(90deg)` }}
        style={
          isDesk
            ? { transform: `translateY(-10px) rotate(${hourRotation}deg)` }
            : { transform: `translateY(-7px) rotate(${hourRotation}deg)` }
        }
        // style={{ transform: `translateY(calc(-50% - 9.3px)) rotate(${hourRotation}deg)` }}
      />
      <div
        className='absolute h-5 w-px rounded-md origin-bottom bg-white transition-all duration-150 ease-out lg:h-7'
        // style={{ transform: `translateY(calc(-50% - 11.25px)) translateX(-0.5px) rotate(0deg)` }}
        style={
          isDesk
            ? { transform: `translateY(-14px) rotate(${minuteRotation}deg)` }
            : { transform: ` translateY(-10px) rotate(${minuteRotation}deg)` }
        }
        // style={{ transform: `translateY(calc(-50% - 11.25px)) translateX(-0.5px) rotate(${minuteRotation}deg)` }}
      />
    </div>
  );
}
