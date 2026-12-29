import { App, ButtonComponent, Command } from 'obsidian';
import MobilePlugin from '../main';
import { CommandSuggestModal } from '../settings';
import { GestureHandler } from '../utils/gesture-handler';

/**
 * Manages quick actions button placement and lifecycle across editor leaves.
 *
 * Responsible for creating, updating, and destroying quick actions button instances for each
 * workspace view. Handles mode switching between default and recording modes.
 * Automatically creates quick actions buttons when new leaves are opened and cleans them up
 * when the plugin is disabled or unloaded.
 */
export class FABManager {
  private fab: MobileFAB | null = null;

  constructor(
    private app: App,
    private plugin: MobilePlugin,
  ) {
    this.refresh();
  }

  refresh(): void {
    this.destroy();
    if (!this.plugin.settings.showFAB) return;

    this.fab = new MobileFAB(this.app, this.plugin, window.self.document.body);
  }

  destroy(): void {
    this.fab?.teardown();
    this.fab = null;
  }
}

/**
 * Mobile quick actions button component.
 *
 * A persistent button that floats at the bottom-right of the editor view,
 * providing quick access to common actions. Features include:
 * - Press: Execute configured command
 * - Hold/right-click: Execute alternative command (e.g., command palette)
 * - Gesture drawing: Draw gestures from the quick actions button to trigger custom commands
 * - Recording mode: Hold to record audio (when audio recorder plugin is available)
 * - Haptic feedback: Vibration feedback on touch devices
 *
 * @extends ButtonComponent
 */
class MobileFAB extends ButtonComponent {
  private gestureHandler!: GestureHandler;

  constructor(
    private app: App,
    public plugin: MobilePlugin,
    containerEl: HTMLElement,
  ) {
    super(containerEl);

    const pressCommandId = plugin.settings.MobileCMDEvents['fab-press'];
    const pressCommand = pressCommandId
      ? app.commands.commands[pressCommandId]
      : undefined;

    this.setTooltip(
      pressCommand?.name ??
        'Create new note (hold or right-click for command palette)',
    )
      .setIcon(pressCommand?.icon ?? 'plus')
      .setClass('mobile-fab')
      .onClick(() => {
        this.plugin.hapticFeedback(10);
        plugin.triggerCMDEvent('fab-press');
      })
      .then(btn =>
        btn.buttonEl.addEventListener('contextmenu', e => {
          e.preventDefault();
          this.plugin.hapticFeedback(20);
          plugin.triggerCMDEvent('fab-longpress');
        }),
      )
      .then(btn => {
        this.gestureHandler = new GestureHandler(
          this.app,
          btn.buttonEl,
          plugin.settings.gestureCommands,
          line => {
            new CommandSuggestModal(
              this.app,
              'New gesture...',
              (command: Command) => {
                // Assign selected command to the new gesture
                this.plugin.settings.gestureCommands.push({
                  name: command.name || 'unnamed',
                  commandId: command.id,
                  gesturePath: JSON.stringify(
                    line.map(p => [
                      Number(p.x.toFixed(2)),
                      Number(p.y.toFixed(2)),
                    ]),
                  ),
                });
                void this.plugin.saveSettings();
              },
            ).open();
          },
          false,
          this.plugin,
        );
      });
  }

  teardown() {
    this.gestureHandler?.destroy();
    this.buttonEl.remove();
  }
}
