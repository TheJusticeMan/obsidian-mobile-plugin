# Mobile UX

Mobile-focused interaction features for [Obsidian](https://obsidian.md).

Mobile UX provides a configurable quick action button, drawn gestures, configurable swipe actions, and a sidebar pullout for switching sidebar tabs.

Obsidian 1.16.2 or later is required. Starting with Obsidian 1.16, native mobile navigation and editing toolbars replace several features that were previously maintained by this plugin.

## Features

### Quick action button

The quick action button uses the icon and tooltip of the command configured for a single press.

- **Press**: Run the quick action press command.
- **Hold/right-click**: Run the quick action hold command.
- **Gesture**: Drag the quick action button and release to recognize a saved gesture.
- **Draw a new gesture**: Draw an unrecognized gesture, then choose a command in the command picker.

The quick action button can be shown or hidden from plugin settings.

### Gestures

Draw any 2D shape from the quick action button to run an Obsidian command.

- Gesture patterns are stored in plugin settings.
- A plus marker shows the starting point of each gesture.
- Existing gestures can be reassigned in settings. Selecting **None** deletes the gesture.
- Gesture drawings are created through the quick action button rather than a separate settings editor.
- The minimum recognition length is configurable.

Gesture recognition only runs when the drawn path exceeds the configured minimum gesture length.

### Swipe actions

Run commands with touch gestures in the mobile workspace:

- Swipe down with two fingers.
- Swipe up with two fingers.
- Swipe up from the bottom of a note.

Each action can be assigned to an Obsidian command in plugin settings. A progress indicator appears as supported swipe gestures are drawn.

### Sidebar pullout

Swipe past the left or right sidebar edge to open a compact sidebar-tab pullout.

- Drag vertically to select a sidebar tab.
- Tap a tab to open it.
- Release to commit the selection.
- Haptic feedback indicates changes between available tabs.

### Haptic feedback

Quick action button interactions and sidebar selection changes can provide vibration feedback on supported mobile devices. Haptic feedback can be enabled or disabled in settings.

## Settings

Open **Settings -> Mobile UX**.

### General

| Setting                | Default | Description                                                     |
| ---------------------- | ------- | --------------------------------------------------------------- |
| Show quick action      | On      | Show or hide the quick action button.                           |
| Enable haptic feedback | On      | Vibrate during supported quick action and sidebar interactions. |

### Commands

| Setting              | Default command ID        | Description                                          |
| -------------------- | ------------------------- | ---------------------------------------------------- |
| Quick action         | `file-explorer:new-file`  | Command run by a single quick action press.          |
| Quick action (hold)  | `command-palette:open`    | Command run by a hold or right-click.                |
| Two-finger pull down | `command-palette:open`    | Command run by pulling down with two fingers.        |
| Two-finger pull up   | None                      | Command run by pulling up with two fingers.          |
| Bottom pull up       | `markdown:toggle-preview` | Command run by swiping up from the bottom of a note. |

All command mappings can be reassigned with the pencil action. Choose **None** in the command picker to clear a mapping.

### Gestures

Saved gestures appear in the **Gestures** list with their drawing and command name. Use the pencil action to reassign a gesture; choose **None** to delete it.

### Advanced

| Setting                | Default | Range                        | Description                                                      |
| ---------------------- | ------- | ---------------------------- | ---------------------------------------------------------------- |
| Minimum gesture length | 20 px   | 10-200 px, in steps of 10 px | Minimum drawn distance required before gesture recognition runs. |

## Quick action positioning

Additional quick action button placement options are available through the Style Settings plugin:

- Bottom, middle, or top vertical placement
- Left, middle, or right horizontal placement
- Distance from the nearest edge
- Hide the gesture dragline

The quick action button has no custom shadow or interaction pseudo-state styling. Native themes and Obsidian controls determine the final visual treatment.

## Commands

Mobile UX adds the **Insert multiple attachments** editor command.

It opens a file picker, uploads the selected files to the active note's attachment location, and inserts Markdown links at the cursor.

## Installation

### Community plugin

1. Open **Settings -> Community plugins**.
2. Browse community plugins.
3. Search for **Mobile UX**.
4. Install and enable the plugin.

### Manual development build

1. Clone this repository into your vault's `.obsidian/plugins/mobile/` directory.
2. Run `npm install`.
3. Run `npm run build`.
4. Reload Obsidian and enable **Mobile UX**.

## Development

Requirements:

- Node.js 18 or later
- npm
- Obsidian 1.16.2 or later

```bash
npm install
npm run dev
npm run build
npm run test
npm run lint
```

Production builds use esbuild and require `main.js`, `manifest.json`, and `styles.css` at the plugin root.

## Native Obsidian replacements

Obsidian 1.16.2 provides native mobile features that replace the previous context-aware toolbar, tab gestures, tablet-mode controls, navigation hiding, and recording workflows:

- Customizable navigation and editor toolbars
- Contextual editing controls
- Native tab switching
- Quick Capture and Voice Capture
- Native attachment, scan, drawing, and photo workflows

The 1.x implementation remains available in the Git history for anyone who wants to fork and maintain those removed features.

## Project structure

```text
src/
  main.ts
  settings.ts
  features/
    fab.ts
    sidebar-swipe.ts
    swipe-actions.ts
  utils/
    gesture-handler.ts
    InsertMultipleAttachments.ts
styles.css
manifest.json
```

## Contributing

Bug reports and feature requests are welcome in the [GitHub issue tracker](https://github.com/TheJusticeMan/obsidian-mobile-plugin/issues).
