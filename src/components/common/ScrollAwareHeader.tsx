'use client';

import { useEffect, useState } from 'react';
import { Header } from './Header';

export const ScrollAwareHeader = () => {
    // Initial state 'dark' because the first section (Quote) is White (needs black logo)
    const [variant, setVariant] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Quote (White BG) -> Dark Variant (Black Logo)
                    if (entry.target.id === 'quote') {
                        setVariant('dark');
                    }
                    // Clock (Black BG) -> Light Variant (White Logo)
                    else if (entry.target.id === 'clock') {
                        setVariant('light');
                    }
                    // Contact (Gradient) -> Light Variant (White Logo)
                    else if (entry.target.id === 'contact') {
                        setVariant('light');
                    }
                }
            });
        }, {
            // Trigger when 50% of the section is visible
            threshold: 0.5
        });

        const quotesSection = document.getElementById('quote');
        const clockSection = document.getElementById('clock');
        const contactSection = document.getElementById('contact');

        if (quotesSection) observer.observe(quotesSection);
        if (clockSection) observer.observe(clockSection);
        if (contactSection) observer.observe(contactSection);

        return () => observer.disconnect();
    }, []);

    return <Header variant={variant} />;
};
