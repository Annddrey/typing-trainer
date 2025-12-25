import React from 'react';
import Promo from '@/components/blocks/promo/promo';
import Benefits from '@/components/blocks/benefits/benefits';
import Training from '@/components/blocks/training/training';
import Progress from '@/components/blocks/progress/progress';
import benefits from '@/components/mocks/benefits-cards';

function MainPage() {
  return (
    <>
      <Promo />
      <Benefits benefits={benefits} />
      <Training />
      <Progress />
    </>
  );
}

export default MainPage;
