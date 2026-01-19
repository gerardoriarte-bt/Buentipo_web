import Link from 'next/link';
import { BuenTipoLogo } from '@/assets/images';

interface Props {
    variant?: 'light' | 'dark';
}

export const Header = ({ variant = 'light' }: Props) => {
    return (
        <header className='w-screen fixed top-0 p-4 z-50 pointer-events-none flex items-center justify-between'>
            <Link href="/" className="pointer-events-auto inline-block">
                <img
                    alt='Buentipo'
                    src={BuenTipoLogo.src}
                    className={`h-16 object-contain animate__animated animate__fadeIn animate__fast animate__delay-1s 2xl:h-20 ${variant === 'dark' ? 'invert' : ''
                        }`}
                />
            </Link>

            <nav className="pointer-events-auto pr-4 md:pr-8 animate__animated animate__fadeIn animate__fast animate__delay-1s">
                <Link
                    href="/portfolio"
                    className={`
                        font-sf-mono text-sm md:text-base tracking-widest font-bold
                        hover:opacity-60 transition-opacity uppercase
                        ${variant === 'dark' ? 'text-black' : 'text-white'}
                    `}
                >
                    Portfolio
                </Link>
            </nav>
        </header>
    );
};
