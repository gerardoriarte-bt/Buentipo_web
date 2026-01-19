'use client';

import { useEffect, useState } from 'react';

import { AuthorRenderer } from '@/components/sections/3dAuthor/renderer';
import { MultiWritter } from '@/components/ui/typewriter/multi';

import { Author } from '@/interfaces';
import { defaultAuthor } from '@/utils';

interface Props {
  initialAuthor: Author;
  history: string;
  location: string;
}

export const AuthorHero = ({ initialAuthor, location, history }: Props) => {
  const [state, setState] = useState(0); // 0 Means start and 1 means author selected
  const [showSeeker, setShowSeeker] = useState(false);

  const handleState = (step: number) => setState(step);

  useEffect(() => {
    setTimeout(() => {
      setShowSeeker(true);
    }, 8000);

    return () => {};
  }, [setShowSeeker]);

  return (
    <section id='prompt' className='relative h-screen w-screen'>
      <div
        className={`
          absolute z-10 h-screen w-screen 
          flex flex-col gap-4 p-5 px-16 sm:pr-16
          ${state === 0 ? 'items-center justify-center' : 'items-start justify-start'}
        
          animate__animated animate__fadeIn animate__faster
        `}
      >
        {state === 0 ? (
          <>
            <div className='font-sf-mono font-normal text-white -mt-[120px] !text-sm 2xl:!text-lg 2xl:-mt-[170px]'>
              <span>{'[PROMPT]'}</span>
              <br />
              <br />
              <span>WRITE A STORY ABOUT A [BUENTIPO]</span>
              <br />
              <br />
              <br />
              <br />
              <div className='flex flex-wrap items-center justify-center gap-3 md:justify-start'>
                {/* <b className='text-white border-2 border-white rounded-full px-8 py-2 mx-1 shadow-inner'>BUENTIPO</b> AS */}
                AS IF WRITING BY
                <b className='text-white border border-white font-normal text-center rounded-full min-w-52 px-8 py-2 md:mx-7 shadow-inner'>
                  {initialAuthor.name}
                </b>
                THE STORY HAPPENS IN
                <b className='text-white border border-white font-normal text-center rounded-full min-w-52 px-8 py-2 md:mx-7 md:mr-3.5 shadow-inner'>
                  {location}
                </b>
                <button
                  className={`
                    animate__animated animate__fadeIn animate__faster
                    text-[#0d0d75] border border-white bg-white
                    font-normal text-center transition-all duration-200 ease-out
                    min-w-52 px-6 py-2 rounded-full xl:ml-3.5
                    hover:scale-95
                  `}
                  onClick={() => handleState(1)}
                >
                  CREATE STORY
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className='h-screen flex flex-col justify-center md:w-1/2 md:pl-32 xl:pl-48 2xl:pl-80'>
            <MultiWritter
              textsClassName='!font-mono !font-semibold !text-white !text-left !text-sm 2xl:!text-lg'
              texts={[
                {
                  text: `[PROMPT]`,
                  delay: 15,
                },
                {
                  text: '\n\n',
                  component: <br />,
                  delay: -1,
                },
                {
                  text: `WRITE A STORY ABOUT A [BUENTIPO] AS IF WRITING BY [${
                    initialAuthor.name
                  }] THE STORY HAPPENS IN ${location.toUpperCase()}.`,
                  delay: 15,
                },
                {
                  text: '\n\n',
                  component: <br />,
                  delay: -1,
                },
                { text: `> ${history}`, delay: 15 },
                {
                  text: '\n\n',
                  component: <br />,
                  delay: 1,
                },
                {
                  text: '\n',
                  delay: 1,
                },
                {
                  text: '\n',
                  delay: 1,
                },
                {
                  text: '\n',
                  delay: 1,
                },
                {
                  text: '\n',
                  delay: 1,
                },
                {
                  text: '\n',
                  delay: 1,
                },
                {
                  text: '',
                  delay: 1,
                  component: (
                    <div>
                      <button
                        className={`
                          animate__animated animate__fadeIn animate__faster
                          text-[#0d0d75] border border-white bg-white
                          font-normal text-center transition-all duration-200 ease-out
                          min-w-52 px-6 py-2 rounded-full mt-5 md:mt-10 lg:mt-16 xl:mt-20 2xl:mt-24
                          hover:scale-95
                        `}
                        onClick={() => handleState(0)}
                      >
                        GO BACK
                      </button>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        )}
      </div>

      {state === 0 ? (
        <AuthorRenderer author={defaultAuthor} isInitial />
      ) : (
        <>
          <AuthorRenderer author={initialAuthor} isInitial={false} />
          {/* <div
            onClick={() => handleState(0)}
            className={`
              absolute bottom-5 right-5 h-10 w-10 z-40 
              cursor-pointer flex items-center justify-center
              transition-all duration-200 ease-out
              hover:rotate-180 hover:text-[#F17710]
            `}
          >
            <span className='material-symbols-rounded'>close</span>
          </div> */}
        </>
      )}

      {/* Scroll Seeker */}
      {showSeeker && state === 0 && (
        <div className='absolute bottom-32 right-1/2 h-fit w-fit animate__animated animate__fadeIn animate__faster text-white md:bottom-10'>
          <span className='material-symbols-rounded animate__animated animate__bounce animate__infinite animate__slow'>
            keyboard_arrow_down
          </span>
        </div>
      )}
    </section>
  );
};
