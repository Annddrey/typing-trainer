import { TitleSize } from '../title/title';
import { StyledDescription } from './styled';

interface DescriptionProps {
  size: TitleSize;
  children: React.ReactNode;
}

function Description({ size, children }: DescriptionProps) {
  return <StyledDescription $size={size}>{children}</StyledDescription>;
}

export default Description;
