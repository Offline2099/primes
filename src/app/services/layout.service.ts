import { Injectable, Signal, computed } from '@angular/core';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Layout } from '../constants/layout.enum';
import { BREAKPOINTS } from '../constants/breakpoints';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {

  layout: Signal<Layout>;
  isFinePointer: Signal<boolean>;
  isMobile: Signal<boolean>;
  isTablet: Signal<boolean>;
  isDesktop: Signal<boolean>;

  constructor(private observer: BreakpointObserver) {
    this.layout = toSignal(
      this.observer
        .observe(Object.values(BREAKPOINTS))
        .pipe(map(state => this.getCurrentLayout(state))),
      { requireSync: true }
    );
    this.isFinePointer = toSignal(
      this.observer.observe('(pointer: fine)').pipe(map(state => state.matches)),
      { initialValue: false }
    );
    this.isMobile = computed<boolean>(() => this.layout() === Layout.mobile);
    this.isTablet = computed<boolean>(() => this.layout() === Layout.tablet);
    this.isDesktop = computed<boolean>(() => this.layout() === Layout.desktop);
  }

  private getCurrentLayout(state: BreakpointState): Layout {
    const [key, _]: string[] =
      Object.entries(BREAKPOINTS).find(([_, value]) => state.breakpoints[value]) || [''];
    return Number(key);
  }

}
