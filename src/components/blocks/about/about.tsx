import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { Br, HeadingWrapper, Sectioninner } from './styled';
import Title from '@/components/ui/title/title';
import TitleDescription from '@/components/ui/title-description/title-description';

function About() {
  return (
    <SectionWrapper>
      <Sectioninner>
        <HeadingWrapper>
          <Title level={2} size="medium">
            Тренажер слепой печати — это <Br />
            онлайн-инструмент для развития <Br />
            быстроты и точности набора <Br />
            текста без зрительного контроля.
          </Title>
          <TitleDescription size="medium">
            Освойте навык, который <Br />
            поможет вам работать быстрее, <Br />
            эффективнее и с меньшим стрессом.
          </TitleDescription>
        </HeadingWrapper>
      </Sectioninner>
    </SectionWrapper>
  );
}

export default About;
