import TypingProgram from '@/components/blocks/typing-program/typing-program';
import ProgramHeader from '@/components/blocks/program-header/program-header';
import SEO from '@/components/SEO';
import { AppRoute } from '@/consts';

function Program() {
  return (
    <>
      <SEO
        title="Программа упражнений"
        description="Полная программа упражнений для слепой печати на Flikky. Выберите раскладку клавиатуры (русскую, английскую или другую) и тренируйтесь по урокам, адаптированным под неё. От постановки рук до скоростного набора."
        canonicalUrl={AppRoute.PROGRAM}
      />
      <ProgramHeader />
      <TypingProgram />
    </>
  );
}

export default Program;
