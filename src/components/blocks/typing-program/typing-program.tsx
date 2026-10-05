import SectionWrapper from '@/components/layout/section-wrapper/section-wrapper';
import { useAppSelector } from '@/app/hooks';
import { selectCurrentProgram } from '@/features/programs/program-selectors';
import { ProgramList, StyledSection } from './styled';
import ProgramSection from './program-section';
import { Li } from '@/components/styled';
import { useDropdownStates } from '@/utils/hooks';
import { useGetLegalStatusQuery } from '@/features/legal/legal-api';
import Button from '@/components/ui/button/button';

function TypingProgram() {
  const currentProgram = useAppSelector(selectCurrentProgram);

  const { toggle, getIsOpen } = useDropdownStates();

  const user = useAppSelector((state) => state.user.user);

  const { isSuccess, isFetching, isError, refetch } = useGetLegalStatusQuery(
    undefined,
    {
      skip: !user,
    }
  );

  const isCheckingLegalStatus =
    Boolean(user) && (isFetching || (!isSuccess && !isError));

  return (
    <StyledSection>
      <SectionWrapper>
        {isCheckingLegalStatus && (
          <p role="status">Проверяем доступ к упражнениям…</p>
        )}

        {user && isError && !isFetching && (
          <div role="alert">
            <p>
              Не удалось проверить доступ к упражнениям. Попробуйте ещё раз.
            </p>

            <Button
              type="button"
              buttonStyle="secondary"
              onClick={() => void refetch()}
            >
              Повторить проверку
            </Button>
          </div>
        )}

        <ProgramList>
          {currentProgram?.sections?.length &&
            currentProgram.sections.map((section) => {
              const sectionId = `section-${currentProgram.id}-${section.id}`;
              return (
                <Li key={section.id}>
                  <ProgramSection
                    section={section}
                    programId={currentProgram.id}
                    isOpen={getIsOpen(sectionId)}
                    onOpenChange={() => toggle(sectionId)}
                    toggle={toggle}
                    getIsOpen={getIsOpen}
                  />
                </Li>
              );
            })}
        </ProgramList>
      </SectionWrapper>
    </StyledSection>
  );
}

export default TypingProgram;
