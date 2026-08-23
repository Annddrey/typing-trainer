import Title from '@/components/ui/title/title';
import { SectionInner, Text } from './styled';
import Button from '@/components/ui/button/button';
import { DefaultLink } from '@/components/styled';
import { AppRoute } from '@/consts';
import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { useAppSelector } from '@/app/hooks';

function StartToday() {
  const user = useAppSelector((state) => state.user.user);
  return (
    <SectionWrapper>
      <SectionInner>
        <Title level={2} size="medium">
          Начните сегодня!
        </Title>
        <Text>Регистрация бесплатна, никаких ограничений.</Text>
        <Button
          as={DefaultLink}
          to={user === null ? AppRoute.REGISTRATION : AppRoute.PROFILE}
          buttonStyle="primary"
        >
          Зарегистрироваться
        </Button>
      </SectionInner>
    </SectionWrapper>
  );
}

export default StartToday;
