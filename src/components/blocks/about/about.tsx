import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { Br, HeadingWrapper, Sectioninner } from './styled';
import Title from '@/components/ui/title/title';
import Description from '@/components/ui/description/description';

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
          <Description size="medium">
            Освойте навык, который <Br />
            поможет вам работать быстрее, <Br />
            эффективнее и с меньшим стрессом.
          </Description>
        </HeadingWrapper>
      </Sectioninner>
    </SectionWrapper>
  );
}

export default About;
