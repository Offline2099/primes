import { Layout } from './layout.enum';

export const BREAKPOINTS: Record<Layout, string> = {
  [Layout.mobile]: '(max-width: 599px)',
  [Layout.tablet]: '(min-width: 600px) and (max-width: 991px)',
  [Layout.desktop]: '(min-width: 992px)'
};
