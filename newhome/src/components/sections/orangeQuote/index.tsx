'use client';

export const OrangeQuote = () => {
  return (
    <section
      id='quote'
      className={`
        min-h-screen w-screen 
        relative flex flex-col 
        items-center justify-center 
        orange_grad p-10 
        text-center font-denton 
        font-light 
        text-white text-7xl 
        xl:text-8xl 2xl:text-[160px]
      `}
    >
      <div className='flex flex-col justify-center pb-32 md:pb-0'>
        <span>
          Buentipo is a <i className='font-denton-italic'> fiercely tuned</i>
        </span>
        <span>
          <i className='font-denton-italic'>romance</i> between culture
        </span>
        <span>and modern narrative</span>
      </div>

      {/* Floating */}
      <div
        className='
              absolute
              mt-12 
              text-center
              font-sf-mono 
              text-sm 
              sm:text-base 
              text-white/80 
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
