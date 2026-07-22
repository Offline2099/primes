import { Injectable, Signal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Layout } from '../constants/layout.enum';
import { BREAKPOINTS } from '../constants/breakpoints';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {

  isFinePointer: Signal<boolean>;
  isMobile: Signal<boolean>;
  isTablet: Signal<boolean>;
  isDesktop: Signal<boolean>;

  constructor(private observer: BreakpointObserver) {
    this.isFinePointer = this.observe('(pointer: fine)');
    this.isMobile = this.observe(BREAKPOINTS[Layout.mobile]);
    this.isTablet = this.observe(BREAKPOINTS[Layout.tablet]);
    this.isDesktop = this.observe(BREAKPOINTS[Layout.desktop]);
  }

  private observe(feature: string): Signal<boolean> {
    return toSignal(
      this.observer.observe(feature).pipe(map(state => state.matches)),
      { requireSync: true }
    );
  }

}
