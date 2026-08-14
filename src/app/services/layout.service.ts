import { Service, Signal, inject } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Layout } from '../constants/layout.enum';
import { BREAKPOINTS } from '../constants/breakpoints';

@Service()
export class LayoutService {

  private observer = inject(BreakpointObserver);

  isFinePointer = this.observe('(pointer: fine)');
  isMobile = this.observe(BREAKPOINTS[Layout.mobile]);
  isTablet = this.observe(BREAKPOINTS[Layout.tablet]);
  isDesktop = this.observe(BREAKPOINTS[Layout.desktop]);

  private observe(feature: string): Signal<boolean> {
    return toSignal(
      this.observer.observe(feature).pipe(map(state => state.matches)),
      { requireSync: true }
    );
  }

}
