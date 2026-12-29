import { Component } from 'obsidian';
import type { App } from 'obsidian';
import MobilePlugin from '../main';

const SWIPE_THRESHOLD = 80;

export class SwipeActions extends Component {
  private indicatorEl: HTMLDivElement | null = null;
  private touchStartY: number | null = null;
  private touchPoints = 0;
  private touchDistance = 0;
  private touchDirection: 'up' | 'down' | null = null;
  private singleSwipeStartAtBottom = false;

  constructor(
    private readonly app: App,
    private readonly plugin: MobilePlugin,
  ) {
    super();
  }

  onload(): void {
    this.app.workspace.onLayoutReady(() => {
      const containerEl = this.app.workspace.rootSplit?.containerEl;
      if (!containerEl) return;

      this.registerDomEvent(containerEl, 'touchstart', event =>
        this.handleTouchStart(event),
      );
      this.registerDomEvent(containerEl, 'touchmove', event =>
        this.handleTouchMove(event),
      );
      this.registerDomEvent(containerEl, 'touchend', () =>
        this.finishTouch(true),
      );
      this.registerDomEvent(containerEl, 'touchcancel', () =>
        this.finishTouch(false),
      );
    });

    this.register(() => this.destroyIndicator());
  }

  private handleTouchStart(event: TouchEvent): void {
    this.touchPoints = event.touches.length;
    this.touchStartY = this.getAverageTouchY(event);
    this.touchDistance = 0;
    this.touchDirection = null;
    this.singleSwipeStartAtBottom =
      this.touchPoints === 1 && this.isTouchAtBottomOfScrollable(event);
    this.hideIndicator();
  }

  private handleTouchMove(event: TouchEvent): void {
    if (this.touchStartY === null) return;

    const currentY = this.getAverageTouchY(event);
    if (currentY === null) return;

    const deltaY = currentY - this.touchStartY;
    const direction = deltaY > 0 ? 'down' : 'up';
    const singleSwipeValid =
      this.touchPoints === 1 &&
      direction === 'up' &&
      this.singleSwipeStartAtBottom;
    const validGesture = this.touchPoints === 2 || singleSwipeValid;
    this.touchDistance = validGesture ? Math.abs(deltaY) : 0;
    this.touchDirection = validGesture ? direction : null;
    if (!this.touchDistance) {
      this.hideIndicator();
      return;
    }

    const side = direction === 'down' ? 'top' : 'bottom';
    const indicator = this.getIndicator();
    indicator.removeClass('swipe-action-indicator-top');
    indicator.removeClass('swipe-action-indicator-bottom');
    indicator.addClass(`swipe-action-indicator-${side}`);
    indicator.addClass('is-visible');
    indicator.style.setProperty(
      '--swipe-action-progress',
      `${Math.min(this.touchDistance / SWIPE_THRESHOLD, 1)}`,
    );
  }

  private finishTouch(triggerAction: boolean): void {
    const points = this.touchPoints;
    const distance = this.touchDistance;
    const direction = this.touchDirection;
    this.hideIndicator();
    this.touchStartY = null;
    this.touchPoints = 0;
    this.touchDistance = 0;
    this.touchDirection = null;
    this.singleSwipeStartAtBottom = false;

    if (!triggerAction || distance < SWIPE_THRESHOLD) return;

    if (points === 2) {
      this.runAction(
        direction === 'down' ? 'two-finger-swipe-down' : 'two-finger-swipe-up',
      );
    } else if (points === 1) {
      this.runAction('note-bottom-swipe-up');
    }
  }

  private isTouchAtBottomOfScrollable(event: TouchEvent): boolean {
    const target = event.target;
    if (!(target instanceof Node)) return false;

    const baseEl =
      target.nodeType === Node.ELEMENT_NODE
        ? (target as Element)
        : target.parentElement;
    const scrollableEl = this.findScrollableAncestor(baseEl);
    if (!scrollableEl) return false;

    if (scrollableEl.scrollHeight <= scrollableEl.clientHeight + 1) {
      return true;
    }

    return (
      scrollableEl.scrollTop + scrollableEl.clientHeight >=
      scrollableEl.scrollHeight - 2
    );
  }

  private findScrollableAncestor(startEl: Element | null): Element | null {
    let current: Element | null = startEl;

    while (current && current !== window.activeDocument.body) {
      if (current.scrollHeight > current.clientHeight + 1) {
        const overflowY = window.getComputedStyle(current).overflowY;
        if (
          overflowY === 'auto' ||
          overflowY === 'scroll' ||
          overflowY === 'overlay'
        ) {
          return current;
        }
      }
      current = current.parentElement;
    }

    const fallback = window.activeDocument.scrollingElement;
    return fallback ?? null;
  }

  private getAverageTouchY(event: TouchEvent): number | null {
    if (!event.touches.length) return null;

    return (
      Array.from(event.touches).reduce(
        (total, touch) => total + touch.clientY,
        0,
      ) / event.touches.length
    );
  }

  private getIndicator(): HTMLDivElement {
    if (!this.indicatorEl) {
      this.indicatorEl = window.activeDocument.body.createDiv({
        cls: 'swipe-action-indicator',
        attr: { 'aria-hidden': 'true' },
      });
    }
    return this.indicatorEl;
  }

  private hideIndicator(): void {
    this.indicatorEl?.removeClass('is-visible');
  }

  private destroyIndicator(): void {
    this.indicatorEl?.detach();
    this.indicatorEl = null;
    this.touchStartY = null;
    this.touchPoints = 0;
    this.touchDistance = 0;
    this.touchDirection = null;
    this.singleSwipeStartAtBottom = false;
  }

  private runAction(
    event:
      'two-finger-swipe-down' | 'two-finger-swipe-up' | 'note-bottom-swipe-up',
  ): void {
    const commandId = this.plugin.settings.MobileCMDEvents[event];
    if (!commandId) {
      return;
    }

    this.app.commands.executeCommandById(commandId);
  }
}
