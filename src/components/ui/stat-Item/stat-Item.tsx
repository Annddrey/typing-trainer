import { StatItemStyled } from './styled';

interface StatItemProps {
  label: string;
  value: string;
}

function StatItem({ label, value }: StatItemProps) {
  return (
    <StatItemStyled>
      <span>{label}</span>
      <span>{value}</span>
    </StatItemStyled>
  );
}

export default StatItem;
