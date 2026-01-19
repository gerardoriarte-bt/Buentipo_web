import { ScrollAwareHeader } from "@/components/common/ScrollAwareHeader";
import { BuenTipoLogo } from '@/assets/images';

type Props = React.PropsWithChildren;

const SECTIONS = [
  {
    name: 'quote',
    color: '#000000', // Black
  },
  {
    name: 'clock',
    color: '#FFFFFF', // White
  },
  {
    name: 'contact',
    color: '#2F77DD', // Blue
  },
];

export default function HomeLayout({ children }: Props) {
  return (
    <>
      {/* Header */}
      <ScrollAwareHeader />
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
