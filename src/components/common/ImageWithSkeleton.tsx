"use client";

import { useState } from 'react';
import Image from 'next/image';

interface Props {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
}

export const ImageWithSkeleton = ({ src, alt, className = '', priority = false }: Props) => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse z-10" />
            )}
            <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                priority={priority}
                className={`object-cover transition-all duration-700 ease-in-out ${isLoading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                    }`}
                onLoad={() => setIsLoading(false)}
            />
        </div>
    );
};
