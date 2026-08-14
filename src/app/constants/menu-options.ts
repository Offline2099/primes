import { Mode } from './mode.enum';

interface MenuOption {
  mode: Mode;
  title: string;
  features: string[];
}

export const MENU_OPTIONS: MenuOption[] = [
  {
    mode: Mode.easy,
    title: 'EASY',
    features: ['The objectives can be completed in any order.']
  },
  {
    mode: Mode.normal,
    title: 'NORMAL',
    features: ['The objectives must be completed in the order they appear.']
  },
  {
    mode: Mode.hard,
    title: 'HARD',
    features: [
      'The objectives must be completed in the order they appear.',
      'Each level must be finished before the timer runs out.'
    ]
  }
];
