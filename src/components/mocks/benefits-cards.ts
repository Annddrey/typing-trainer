import Accuracy from '@/assets/accuracy.svg?url';
import Speed from '@/assets/speed.svg?url';
import Productivity from '@/assets/productivity.svg?url';
import Skill from '@/assets/skill.svg?url';

const benefits: Benefit[] = [
  {
    title: 'Увеличьте скорость в 2-3 раза',
    description:
      'Набирайте текст до 300+ символов в минуту, не отрывая глаз от экрана — идеально для работы с документами или кодом.',
    src: Speed,
  },
  {
    title: 'Повысьте продуктивность',
    description:
      'Освободите внимание для идей, а не механики — пишите отчеты, статьи или чаты быстрее и эффективнее.',
    src: Productivity,
  },
  {
    title: 'Полезный навык на всю жизнь',
    description:
      'Полезно для карьеры в IT, журналистике или любой офисной работе — инвестиция в себя.',
    src: Skill,
  },
  {
    title: 'Сократите ошибки и усталость',
    description:
      'Забудьте о постоянных взглядах на клавиатуру — меньше опечаток, напряжения в шее и глазах.',
    src: Accuracy,
  },
];

export default benefits;
