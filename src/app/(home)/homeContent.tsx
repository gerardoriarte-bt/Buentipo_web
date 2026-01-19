'use client';

import { TimeZonesShowcase } from '@/components/sections/timeZones';
import { OrangeQuote } from '@/components/sections/orangeQuote';
// import { OurServices } from '@/components/sections/ourServices';
import { ContactSection } from '@/components/sections/contact';
// import { AuthorHero } from '@/components/sections/3dAuthor';

// import { Author } from '@/interfaces';

import 'material-symbols';

export const HomeContent = () => {
  return (
    <>
      <OrangeQuote />
      {/* <OurServices /> */}
      <TimeZonesShowcase />
      <ContactSection />
    </>
  );
};
