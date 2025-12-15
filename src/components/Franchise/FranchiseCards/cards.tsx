import img1 from '@/assets/images/franchiseCards/img-card-1.png';
import img2 from '@/assets/images/franchiseCards/img-card-2.png';
import img3 from '@/assets/images/franchiseCards/img-card-3.png';
import img4 from '@/assets/images/franchiseCards/img-card-4.png';
import img5 from '@/assets/images/franchiseCards/img-card-5.png';
import Emoji1 from '@/assets/icons/franchise/ico-fistLeft.png';
import Emoji2 from '@/assets/icons/franchise/ico-fistRight.png';
import Emoji3 from '@/assets/icons/franchise/ico-heatSmile.png';
import Emoji4 from '@/assets/icons/franchise/ico-smile.png';

export interface IFranchiseCard {
  id: number;
  img: string;
  type: string;
  area: number;
  description: string;
}

export const cardsArrayBig: IFranchiseCard[] = [
  {
    id: 1,
    img: img1,
    type: 'Фудкорт',
    area: 40,
    description: 'Упрощённое меню. Основные продукты: разновидности донеров, акцент на быстром обслуживании.'
  },
  {
    id: 2,
    img: img2,
    type: 'Ресторан полного цикла ',
    area: 150,
    description:
      'Широкий ассортимент блюд. Основные продукты: разновидности донеров, бургеров, крылышек и т.д., комфортный зал для гостей.'
  },
  {
    id: 3,
    img: img3,
    type: 'Флагманский ресторан',
    area: 250,
    description:
      'Уникальный дизайн интерьера, широкий ассортимент блюд. Основные  продукты: разновидности донеров, бургеров, крылышек и т.д., максимальный уровень сервиса.'
  }
];

export const cardsArraySmall: IFranchiseCard[] = [
  {
    id: 1,
    img: img4,
    type: 'Фудкорт ',
    area: 25,
    description: 'Упрощённое меню. Основные продукты: разновидности донеров, акцент на быстром обслуживании.'
  },
  {
    id: 2,
    img: img5,
    type: 'Фудкорт ',
    area: 40,
    description:
      'Широкий ассортимент блюд. Основные продукты: разновидности донеров, бургеров, крылышек и т.д., акцент на быстром обслуживании.'
  }
];

export interface ICards {
  line_1: string | string[];
  line_2?: string | number;
  unit?: string;
  line_3?: string;
  line_4?: string;
  className?: string;
}
export const numberCards: ICards[] = [
  {
    line_1: 'Более',
    line_2: 8,
    unit: 'лет',
    line_3: 'Развития и инноваций',
    className: 'card_1'
  },
  {
    line_1: 'Более',
    line_2: 50000,
    line_3: 'Посетителей заведения в месяц',
    className: 'card_2'
  },
  {
    line_1: 'Больше',
    line_2: 30000,
    line_3: 'Раз в месяц посетители заказывают Донер ',
    className: 'card_3'
  },
  {
    line_1: 'Средний чек',
    line_2: 4000,
    unit: '₸',
    line_3: 'Средняя сумма заказа гостя',
    className: 'card_4'
  }
];
export const values: ICards[] = [
  {
    line_1: 'Честность',
    line_2: 'Мы ценим прозрачность всех процессов и условий',
    className: 'value_1'
  },
  {
    line_1: 'Заботу о клиентах и сотрудниках',
    line_2: 'Люди – это главное для успешного бизнеса',
    className: 'value_2'
  },
  {
    line_1: 'Поддержание чистоты',
    line_2: 'Здоровье клиентов и сотрудников – залог долголетия для компании',
    className: 'value_3'
  },
  {
    line_1: '​Дружелюбную обстановку',
    line_2: 'Гости всегда должны чуствовать позитив и заботу',
    className: 'value_4'
  }
];
export const philosophy: ICards[] = [
  {
    line_1: [Emoji1, Emoji2],
    line_2: 'Доверие',
    line_3: 'мы строим открытые и надёжные отношения с клиентами и партнёрами',
    className: 'point_1'
  },
  {
    line_1: Emoji3,
    line_2: 'Доступность',
    line_3: 'стремимся быть понятными и удобными для каждого',
    className: 'point_2'
  },
  {
    line_1: Emoji4,
    line_2: 'Позитив',
    line_3: 'наполняем каждое общение тёплыми эмоциями и доброжелательностью',
    className: 'point_3'
  }
];
export const flexPoint: ICards[] = [
  {
    line_1:
      'Наши блюда – это уникальные разработки на основе современных технологий. Полуфабрикаты для Smile’s не имеют аналогов и отличаются исключительным вкусом.',
    className: 'flex_point_1'
  },
  {
    line_1:
      'Собственная разработка упаковки и комплектующих делает наш продукт ещё более удобным для потребителей, подчёркивая уникальность бренда.',
    className: 'flex_point_2'
  },
  {
    line_1: 'Мы гарантируем быстрое обслуживание без лишнего ожидания, сохраняя высокий уровень сервиса.',
    className: 'flex_point_3'
  },
  {
    line_1:
      'Благодаря стандартам приготовления, в любом городе «Smile’s» радует гостей неизменно восхитительным вкусом.',
    className: 'flex_point_4'
  }
];
export const way: ICards[] = [
  {
    line_1:
      'Станьте частью динамично развивающейся сети Smile’s и внесите вклад в популяризацию качественного сервиса и вкусных блюд. Мы создаём не просто рестораны, а уникальные пространства, которые приносят радость и комфорт нашим гостям.',
    className: 'way_card_1'
  },
  {
    line_1:
      'Развивая собственные заведения, мы убедились в эффективности нашей бизнес-модели, и теперь предлагаем вам возможность стать частью семьи Smile’s. Франшиза Smile’s – это готовая система для запуска успешного бизнеса с минимальными рисками.',
    className: 'way_card_2'
  }
];
export const choose_us: ICards[] = [
  {
    line_1: '1.',
    line_2: 'Стабильная бизнес-модель',
    line_3:
      'Мы предлагаем проверенную и отлаженную систему работы, которая обеспечивает стабильное качество и упрощает управление бизнесом.',
    className: 'choose_us_point_1'
  },
  {
    line_1: '2.',
    line_2: 'Поддержка на всех этапах',
    line_3:
      'Наша команда помогает вам на каждом шагу: от выбора места для заведения до ежедневного операционного управления. Вы всегда будете чувствовать поддержку и получать консультации по развитию.',
    className: 'choose_us_point_2'
  },
  {
    line_1: '3.',
    line_2: 'Качественный продукт',
    line_3:
      'Уникальные рецепты и современные технологии – основа блюд Smile’s. Ваши гости получают стабильное качество, а вы – гарантию успеха.',
    className: 'choose_us_point_3'
  },
  {
    line_1: '4.',
    line_2: 'Фокус на эффективности',
    line_3:
      'Мы оптимизируем процессы, чтобы ваше заведение приносило максимум прибыли при минимальных затратах времени и ресурсов.',
    className: 'choose_us_point_4'
  },
  {
    line_1: '5.',
    line_2: 'Инвестиции в партнёров',
    line_3:
      'Мы зарабатываем на успехе наших франчайзи, а не на вступительных взносах. Наша цель - развивать сеть вместе с партнёрами, предоставляя им инструменты для роста и процветания',
    className: 'choose_us_point_5'
  }
];
