import {
  App,
  Command,
  FuzzySuggestModal,
  getIconIds,
  PluginSettingTab,
  Setting,
  SettingDefinitionItem,
  SettingGroupItem,
  SuggestModal,
} from 'obsidian';
import MobilePlugin from './main';
import { GestureCommand, GestureHandler } from './utils/gesture-handler';

export type SwipeActionEvent =
  'twoFingerSwipeDown' | 'twoFingerSwipeUp' | 'noteBottomSwipeUp';

export const SwipeActionEventsDesc: Record<SwipeActionEvent, [string, string]> =
  {
    twoFingerSwipeDown: [
      'Two-finger pull down command',
      'Configure the command to run when you pull down from the top with two fingers',
    ],
    twoFingerSwipeUp: [
      'Two-finger pull up command',
      'Configure the command to run when you pull up from the bottom with two fingers ',
    ],
    noteBottomSwipeUp: [
      'Pull up command',
      'Configure the command to run when you pull up from the bottom',
    ],
  };

export interface SwipeActionConfig {
  twoFingerSwipeDown: string;
  twoFingerSwipeUp: string;
  noteBottomSwipeUp: string;
}

export type MobileCMDEvent = 'fab-longpress' | 'fab-press';

export const MobileCMDEventsDesc: Record<MobileCMDEvent, [string, string]> = {
  'fab-longpress': [
    'FAB long press',
    'Select command to execute when the "Floating Action Button" is long-pressed',
  ],
  'fab-press': [
    'FAB press',
    'Select command to execute when the "Floating Action Button" is pressed',
  ],
};

export interface MobilePluginSettings {
  showCommandConfirmation: boolean;
  MobileCMDEvents: Record<MobileCMDEvent, string>;
  plusLongpress?: string;
  pluspress?: string;
  showFAB: boolean;
  enableHapticFeedback: boolean;
  gestureCommands: GestureCommand[];
  minGestureLength: number;
  swipeActions: SwipeActionConfig;
}

export const DEFAULT_SETTINGS: MobilePluginSettings = {
  MobileCMDEvents: {
    'fab-longpress': 'command-palette:open',
    'fab-press': 'file-explorer:new-file',
  },
  showCommandConfirmation: true,
  showFAB: true,
  gestureCommands: [],
  minGestureLength: 20,
  enableHapticFeedback: true,
  swipeActions: {
    twoFingerSwipeDown: 'command-palette:open',
    twoFingerSwipeUp: '',
    noteBottomSwipeUp: 'markdown:toggle-preview',
  },
};

/**
 * Modal for selecting an icon from available Lucide icons in Obsidian.
 *
 * Provides a searchable list of all available icon IDs with visual preview.
 * Used for customizing command icons in configurations.
 *
 * @extends SuggestModal
 */
export class IconSuggestModal extends SuggestModal<string> {
  onSubmit: (result: string) => void;
  icons: string[];
  getSuggestions(query: string): string[] | Promise<string[]> {
    const lowerQuery = query.toLowerCase();
    return this.icons.filter(icon => icon.toLowerCase().includes(lowerQuery));
  }

  renderSuggestion(value: string, el: HTMLElement): void {
    new Setting(el)
      .setName(value)
      .addExtraButton(btn => btn.setIcon(`${value}`));
  }

  constructor(app: App, onSubmit: (result: string) => void) {
    super(app);
    this.onSubmit = onSubmit;
    getIconIds();
    // Use a curated list of common Lucide icons available in Obsidian
    this.icons = getIconIds();

    this.setPlaceholder('Search for an icon...');
  }

  getItems(): string[] {
    return this.icons;
  }

  getItemText(item: string): string {
    return item;
  }

  onChooseItem(item: string) {
    this.onSubmit(item);
  }

  onChooseSuggestion(item: string) {
    this.onSubmit(item);
  }
}

/**
 * Modal for selecting a command from all available Obsidian commands.
 *
 * Provides fuzzy search over all registered commands in the application,
 * displaying command names and allowing quick selection. Used throughout
 * the plugin for assigning commands to various triggers (FAB, gestures, etc.).
 *
 * @extends FuzzySuggestModal
 */
export class CommandSuggestModal extends FuzzySuggestModal<Command> {
  onSubmit: (result: Command) => void;
  commands: Command[];

  constructor(
    public app: App,
    placeholder: string,
    onSubmit: (result: Command) => void,
  ) {
    super(app);

    this.onSubmit = onSubmit;
    this.commands = [
      { id: '', name: 'None' },
      ...Object.values(app.commands?.commands || {}),
    ];
    this.setPlaceholder(placeholder);
  }

  getItems(): Command[] {
    return this.commands;
  }

  getItemText(item: Command): string {
    return item.name;
  }

  onChooseItem(item: Command) {
    this.onSubmit(item);
  }
}

/**
 * Plugin settings tab for configuring mobile plugin options.
 *
 * Provides the main entry point for plugin settings in Obsidian's
 * settings panel. Delegates rendering to MobileSettingsView.
 *
 * @extends PluginSettingTab
 */
export class MobileSettingTab extends PluginSettingTab {
  icon: string = 'smartphone';

  constructor(
    public app: App,
    public plugin: MobilePlugin,
  ) {
    super(app, plugin);
  }

  getControlValue(key: string): unknown {
    return this.plugin.settings[key as keyof MobilePluginSettings];
  }

  setControlValue(key: string, value: unknown): void {
    void this.persistSetting(
      key as keyof MobilePluginSettings,
      value as MobilePluginSettings[keyof MobilePluginSettings],
    );
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      {
        type: 'group',
        heading: 'General',
        items: [
          {
            name: 'Show floating action button',
            desc: 'Show the floating action button in the bottom-right corner',
            control: { type: 'toggle', key: 'showFAB' },
          },
          {
            name: 'Enable haptic feedback',
            desc: 'Vibrate on button interactions (mobile devices only)',
            control: { type: 'toggle', key: 'enableHapticFeedback' },
          },
        ],
      },
      {
        type: 'group',
        heading: 'FAB event commands',
        items: this.getFabEventCommandDefinitions(),
      },
      {
        type: 'group',
        heading: 'Swipe actions',
        items: this.getSwipeActionCommandDefinitions(),
      },
      {
        type: 'list',
        heading: 'Gesture commands',
        emptyState:
          'Draw a new gesture on the floating action button to add a command.',
        items: this.getGestureCommandDefinitions(),
      },
      {
        type: 'group',
        heading: 'Advanced',
        items: [
          {
            name: 'Minimum gesture length',
            desc: 'Minimum length (in pixels) for a gesture to be recognized; adjust if you find gestures are triggering accidentally or not being recognized',
            control: {
              type: 'slider',
              key: 'minGestureLength',
              min: 10,
              max: 200,
              step: 10,
            },
          },
        ],
      },
    ];
  }

  private async persistSetting<S extends keyof MobilePluginSettings>(
    key: S,
    value: MobilePluginSettings[S],
  ): Promise<void> {
    this.plugin.settings[key] = value;
    await this.plugin.saveSettings();
    if (key === 'showFAB') {
      this.plugin.fabManager?.refresh();
    }
  }

  private getFabEventCommandDefinitions(): SettingGroupItem[] {
    return (
      Object.entries(MobileCMDEventsDesc) as [
        MobileCMDEvent,
        [string, string],
      ][]
    ).map(([event, [name, desc]]) => ({
      name,
      desc: `${desc}  The current command is:  ${this.plugin.settings.MobileCMDEvents[event] || 'None'}`,
      render: setting => {
        setting.addExtraButton(button =>
          button
            .setIcon('pencil')
            .setTooltip('Select command')
            .onClick(() => {
              new CommandSuggestModal(
                this.app,
                'Select command...',
                command => {
                  void (async () => {
                    this.plugin.settings.MobileCMDEvents[event] = command.id;
                    await this.plugin.saveSettings();
                    if (event === 'fab-press') {
                      this.plugin.fabManager?.refresh();
                    }
                    this.refreshDefinitions();
                  })();
                },
              ).open();
            }),
        );
      },
    }));
  }

  private getGestureCommandDefinitions(): SettingGroupItem[] {
    return this.plugin.settings.gestureCommands.map((gesture, index) => ({
      name: gesture.name,
      desc: gesture.commandId,
      render: setting => {
        setting
          .addExtraButton(button =>
            button
              .setIcon(GestureHandler.getGestureIcon(gesture))
              .setTooltip('Gesture drawing'),
          )
          .addExtraButton(button =>
            button
              .setIcon('pencil')
              .setTooltip('Reassign command')
              .onClick(() => {
                new CommandSuggestModal(this.app, 'New command...', command => {
                  void (async () => {
                    if (!command.id) {
                      this.plugin.settings.gestureCommands.splice(index, 1);
                      await this.plugin.saveSettings();
                      this.refreshDefinitions();
                      return;
                    }
                    gesture.commandId = command.id;
                    gesture.name = command.name;
                    await this.plugin.saveSettings();
                    this.refreshDefinitions();
                  })();
                }).open();
              }),
          );
      },
    }));
  }

  private getSwipeActionCommandDefinitions(): SettingGroupItem[] {
    return (
      Object.entries(SwipeActionEventsDesc) as [
        SwipeActionEvent,
        [string, string],
      ][]
    ).map(([event, [name, desc]]) => ({
      name,
      desc: `${desc}  The current command is:  ${this.plugin.settings.swipeActions[event] || 'None'}`,
      render: setting => {
        setting.addExtraButton(button =>
          button.setIcon('pencil').onClick(() => {
            new CommandSuggestModal(this.app, 'Select command...', command => {
              void (async () => {
                this.plugin.settings.swipeActions[event] = command.id;
                await this.plugin.saveSettings();
                this.refreshDefinitions();
              })();
            }).open();
          }),
        );
      },
    }));
  }

  private refreshDefinitions(): void {
    const maybeUpdate = (this as unknown as Record<string, unknown>)['update'];

    if (typeof maybeUpdate === 'function') {
      maybeUpdate.call(this);
      return;
    }

    this.containerEl.empty();
  }
}
