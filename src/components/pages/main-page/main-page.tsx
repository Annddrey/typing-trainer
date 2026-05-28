import React from 'react';
import Promo from '@/components/blocks/promo/promo';
import Benefits from '@/components/blocks/benefits/benefits';
import benefits from '@/mocks/benefits-cards';
import About from '@/components/blocks/about/about';
import StartToday from '@/components/blocks/start-today/start-today';
import SEO from '@/components/SEO';

function MainPage() {
  return (
    <>
      <SEO
        title="Flikky — тренажёр слепой печати онлайн"
        description="Flikky — онлайн‑тренажёр слепой печати. Улучшите скорость и точность набора текста."
        canonicalUrl="/"
      />
      <Promo />
      <About />
      <Benefits benefits={benefits} />
      <StartToday />
    </>
  );
}

export default MainPage;
