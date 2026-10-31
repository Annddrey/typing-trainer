import efficiencyImg from '@/assets/benefit-efficiency.jpg';
import growthImg from '@/assets/benefit-growth.jpg';
import convenienceImg from '@/assets/benefit-convenience.jpg';

const benefits: Benefit[] = [
  {
    title: 'Эффективность',
    description:
      'Вы печатаете быстрее и с меньшими ошибками, сокращая время на выполнение задач.',
    src: efficiencyImg,
  },
  {
    title: 'Удобство',
    description:
      'Меньше смотрите на клавиатуру — больше внимания уделяете содержанию.',
    src: convenienceImg,
  },
  {
    title: 'Развитие',
    description:
      'Навык слепой печати пригодится для учёбы, работы и саморазвития.',
    src: growthImg,
  },
];

export default benefits;
