import React from 'react';
import Promo from '@/components/blocks/promo/promo';
import Benefits from '@/components/blocks/benefits/benefits';
import benefits from '@/mocks/benefits-cards';
import About from '@/components/blocks/about/about';
import StartToday from '@/components/blocks/start-today/start-today';

function MainPage() {
  return (
    <>
      <Promo />
      <About />
      <Benefits benefits={benefits} />
      <StartToday />
    </>
  );
}

export default MainPage;
