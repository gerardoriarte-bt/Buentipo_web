import { BuenTipoLogo } from '@/assets/images';

type Props = React.PropsWithChildren;

const SECTIONS = [
  {
    name: 'prompt',
    color: '#2F77DD',
  },
  {
    name: 'quote',
    color: '#F17710',
  },
  // {
  //   name: 'our-work',
  //   color: '#414245',
  // },
  {
    name: 'clock',
    color: '#0D0D75',
  },
  {
    name: 'contact',
    color: '#A7A7A7',
  },
];

export default function HomeLayout({ children }: Props) {
  return (
    <>
      {/* Header */}
      <div className='w-screen h-20 fixed top-0 p-10 z-50'>
        <img
          alt='Buentipo'
          src={BuenTipoLogo.src}
          className='h-16 object-contain animate__animated animate__fadeIn animate__fast animate__delay-1s 2xl:h-20'
        />
      </div>
      {/* Content */}
      {children}
      <div className='flex flex-col gap-3 fixed right-5 sm:right-10 z-50 bottom-1/2 translate-y-1/2'>
        {SECTIONS.map(section => (
          <a
            key={section.name}
            href={`#${section.name}`}
            className={`
              w-[18px] h-[18px] 
              rounded-full cursor-pointer
              shadow-lg
              transition-all duration-150 ease-out
              hover:scale-110
            `}
            style={{ backgroundColor: section.color }}
          />
        ))}
      </div>
    </>
  );
}
