import Link from 'next/link';

import { Barbudo, BuenTipoLogo2, ContactBG, Hunger, IGLogo, LOBT, WGF, YTLogo } from '@/assets/images';

export const ContactSection = () => {
  return (
    <section
      id='contact'
      className='min-h-screen w-full bg-gradient-to-br from-[#f4833b] to-[#4169e1]'
      style={{ background: `url(${ContactBG.src})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }}
    >
      <div className='min-h-screen px-6 py-20 flex flex-col items-center justify-between mx-auto 2xl:pt-28'>
        {/* Main Heading */}
        <div className='mb-20 text-center shrink-0'>
          <h1
            className={`
                mb-2 text-center font-denton 
                font-light 
                text-white text-7xl 
                2xl:text-8xl
            `}
          >
            Drop us a <span className='italic'>line</span>
            {/* We chose to be Buentipo,
            <br />
            to be <span className='italic'>the one you choose.</span> */}
          </h1>
        </div>

        {/* Contact Information */}
        <div className='flex flex-col justify-center grow w-full max-w-3xl xl:max-w-5xl 2xl:max-w-6xl'>
          <div className='mb-20'>
            <div className='flex flex-col items-start justify-between gap-2 font-sf-mono text-lg 2xl:text-[22px] text-[#161616] border-b border-[#161616] pb-4 md:flex-row md:items-center'>
              <h2>New Business</h2>
              <Link
                href='mailto:hola@buentipo.com'
                className='transition-all duration-150 ease-out hover:text-white/80'
              >
                HOLA@BUENTIPO.COM
              </Link>
            </div>
            <div className='flex flex-col items-start justify-between gap-2 font-sf-mono text-lg 2xl:text-[22px] text-[#161616] border-b border-[#161616] py-4 md:flex-row md:items-center'>
              <h2>Recruitment</h2>
              <Link
                href='mailto:letsrock@buentipo.com'
                className='transition-all duration-150 ease-out hover:text-white/80'
              >
                LETSROCK@BUENTIPO.COM
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div className='flex justify-between items-center mb-10 2xl:mb-20'>
            <h2 className='font-sf-mono text-lg 2xl:text-[22px] text-[#161616]'>Find us online</h2>
            <div className='flex items-center gap-8 2xl:gap-10'>
              <Link
                href='https://www.instagram.com/buentipo.global/'
                className='transition-all duration-150 ease-out hover:invert'
                aria-label='Instagram'
                target='_blank'
                rel='noopener noreferrer'
              >
                <img src={IGLogo.src} className='h-10 object-contain 2xl:h-14' />
              </Link>
              <Link
                href='https://www.youtube.com/channel/UClCYqep-GEYhiHgevk6ZNKw'
                className='transition-all duration-150 ease-out hover:invert'
                aria-label='YouTube'
                target='_blank'
                rel='noopener noreferrer'
              >
                <img src={YTLogo.src} className='h-8 object-contain 2xl:h-12' />
              </Link>
            </div>
          </div>
        </div>

        {/* Brand Logos */}
        <div className='w-full shrink-0 flex flex-col flex-wrap items-center justify-center gap-5 md:flex-row md:justify-around'>
          <img src={WGF.src} alt='WGF' className='h-auto w-64 object-contain mix-blend-multiply 2xl:w-72' />
          <img src={BuenTipoLogo2.src} alt='Buentipo' className='h-auto w-16 object-contain mix-blend-multiply' />
          <img src={Barbudo.src} alt='Barbudo' className='h-32 w-auto object-contain mix-blend-multiply 2xl:h-48' />
          <img src={LOBT.src} alt='LOBT' className='h-auto w-16 object-contain mix-blend-multiply' />
          <img src={Hunger.src} alt='Hunger' className='h-auto w-64 object-contain mix-blend-multiply 2xl:w-72' />
        </div>
      </div>
    </section>
  );
};
