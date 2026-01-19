'use client';

import { TimeZonesShowcase } from '@/components/sections/timeZones';
import { OrangeQuote } from '@/components/sections/orangeQuote';
// import { OurServices } from '@/components/sections/ourServices';
import { ContactSection } from '@/components/sections/contact';
import { AuthorHero } from '@/components/sections/3dAuthor';

import { Author } from '@/interfaces';

import 'material-symbols';

interface Props {
  initialAuthor: Author;
  history: string;
  location: string;
}

export const HomeContent = ({ initialAuthor, location, history }: Props) => {
  return (
    <>
      <AuthorHero initialAuthor={initialAuthor} location={location} history={history} />
      <OrangeQuote />
      {/* <OurServices /> */}
      <TimeZonesShowcase />
      <ContactSection />
    </>
  );
};
