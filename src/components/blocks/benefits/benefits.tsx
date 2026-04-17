import { VisuallyHiddenText } from '@/components/styled';
import FeatureCard from '@/components/ui/feature-card/feature-card';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { StyledSection, SectionInner, StyledUl, StyledLi } from './styled';

interface Props {
  benefits: Benefit[];
}

function Benefits({ benefits }: Props) {
  return (
    <StyledSection>
      <SectionWrapper>
        <SectionInner>
          <VisuallyHiddenText as="h2">
            Почему стоит освоить слепую печать?
          </VisuallyHiddenText>

          <StyledUl>
            {benefits &&
              benefits.map((benefit) => (
                <StyledLi key={benefit.title}>
                  <FeatureCard {...benefit} />
                </StyledLi>
              ))}
          </StyledUl>
        </SectionInner>
      </SectionWrapper>
    </StyledSection>
  );
}

export default Benefits;
