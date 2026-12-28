import { Component } from 'obsidian';
import type { App } from 'obsidian';
import MobilePlugin from '../main';
import { SwipeActionEvent } from '../settings';

const SWIPE_THRESHOLD = 80;

export class SwipeActions extends Component {
  private indicatorEl: HTMLDivElement | null = null;
  private touchStartY: number | null = null;
  private touchPoints = 0;
  private touchDistance = 0;
  private touchDirection: 'up' | 'down' | null = null;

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
    this.hideIndicator();
  }

  private handleTouchMove(event: TouchEvent): void {
    if (this.touchStartY === null) return;

    const currentY = this.getAverageTouchY(event);
    if (currentY === null) return;

    const deltaY = currentY - this.touchStartY;
    const direction = deltaY > 0 ? 'down' : 'up';
    const validGesture =
      this.touchPoints === 2 || (this.touchPoints === 1 && direction === 'up');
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

    if (!triggerAction || distance < SWIPE_THRESHOLD) return;

    if (points === 2) {
      this.runAction(
        direction === 'down' ? 'twoFingerSwipeDown' : 'twoFingerSwipeUp',
      );
    } else if (points === 1) {
      this.runAction('noteBottomSwipeUp');
    }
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
  }

  private runAction(event: SwipeActionEvent): void {
    const commandId = this.plugin.settings.swipeActions[event];
    if (!commandId) {
      return;
    }

    this.app.commands.executeCommandById(commandId);
  }
}
