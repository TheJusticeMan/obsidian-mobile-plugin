import { Editor, Platform, Plugin } from 'obsidian';
import { FABManager } from './features/fab';
import { SwipePastSideSplit } from './features/sidebar-swipe';
import { SwipeActions } from './features/swipe-actions';
import {
  DEFAULT_SETTINGS,
  MobileCMDEvent,
  MobilePluginSettings,
  MobileSettingTab,
} from './settings';
import { FilesSel } from './utils/InsertMultipleAttachments';

/**
 * Main plugin class for the Obsidian Mobile UX Plugin.
 *
 * Provides mobile-optimized UX enhancements including:
 * - Floating action button (FAB) for quick actions
 * - Context-aware toolbars for editing
 * - Tab gesture support
 * - Wake lock functionality
 * - Custom commands for mobile navigation and selection
 *
 * @extends Plugin
 */
export default class MobilePlugin extends Plugin {
  settings: MobilePluginSettings = DEFAULT_SETTINGS;
  fabManager: FABManager | null = null;

  async onload() {
    await this.loadSettings();

    // Register wake lock toggle command
    this.registerCommands();

    this.addChild(new SwipeActions(this.app, this));

    // Initialize FAB Manager
    this.fabManager = new FABManager(this.app, this);

    this.addChild(new SwipePastSideSplit(this.app, this));

    // Add settings tab
    this.addSettingTab(new MobileSettingTab(this.app, this));
  }

  private registerCommands() {
    if (this.app.emulateMobile)
      this.addCommand({
        id: 'toggle-emulate-phone-mode',
        name: 'Toggle emulate phone mode',
        icon: 'smartphone',
        callback: () => {
          this.app.emulateMobile(!Platform.isMobile);
        },
      });

    this.addCommand({
      id: 'insert-multiple-attachments',
      name: 'Insert multiple attachments',
      icon: 'paperclip',
      editorCallback: (editor: Editor) => new FilesSel(this.app, editor),
    });
  }

  triggerCMDEvent(eventType: MobileCMDEvent): void {
    const cmdId = this.settings.MobileCMDEvents[eventType];

    this.app.commands?.executeCommandById(cmdId);
  }

  hapticFeedback(duration = 10): boolean {
    return (
      this.settings.enableHapticFeedback &&
      navigator.vibrate &&
      navigator.vibrate(duration)
    );
  }

  async loadSettings() {
    const loadedData =
      (await this.loadData()) as Partial<MobilePluginSettings> | null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loadedData ?? {});
    this.settings.swipeActions = Object.assign(
      {},
      DEFAULT_SETTINGS.swipeActions,
      loadedData?.swipeActions ?? {},
    );
    if (this.settings.plusLongpress) {
      this.settings.MobileCMDEvents['fab-longpress'] =
        this.settings.plusLongpress;
      delete this.settings.plusLongpress;
    }
    if (this.settings.pluspress) {
      this.settings.MobileCMDEvents['fab-press'] = this.settings.pluspress;
      delete this.settings.pluspress;
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
