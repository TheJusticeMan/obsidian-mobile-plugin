# Project Context: Obsidian Mobile Plugin

## Overview

This is an Obsidian plugin designed to enhance the mobile user experience. It provides a Quick actions button, drawn gestures, configurable swipe actions, and a sidebar tab pullout.

## Architecture

The project is built using **TypeScript** and the **Obsidian API**.

### Directory Structure (`src/`)

The source code has been organized into functional directories:

- **`src/main.ts`**: The plugin entry point. Handles lifecycle (onload, onunload), command registration, and view registration.
- **`src/settings.ts`**: Configuration logic, settings tab UI, and interface definitions.
- **`src/features/`**: Core feature logic.
  - `fab.ts`: Manages the Quick actions button lifecycle and interactions.
  - `sidebar-swipe.ts`: Implements "swipe past edge" to switch sidebar tabs.
  - `swipe-actions.ts`: Handles configurable two-finger and bottom-edge swipes.
- **`src/utils/`**: Shared utilities.
  - `gesture-handler.ts`: Logic for capturing and recognizing 2D gestures (used by Quick actions).
  - `InsertMultipleAttachments.ts`: Inserts multiple selected attachment files into the active note.

## Key Features

1.  **Quick actions button**: Persistent button for press, hold/right-click, and custom drawn gestures.
2.  **Gestures**: Custom 2D drawing gestures triggered from the Quick actions button to execute arbitrary commands.
3.  **Swipe actions**: Configurable commands for two-finger swipes and one-finger swipes up from the bottom of a note.
4.  **Sidebar pullout**: A compact shortcut for switching sidebar tabs.
5.  **Haptic feedback**: Optional vibration feedback for supported interactions.

## Development & Build

This project uses `npm` for dependency management and `esbuild` for bundling.

### Key Commands

- **Install Dependencies**: `npm install`
- **Build (Production)**: `npm run build`
  - Runs `format`, compiles TypeScript, and bundles with `esbuild`.
- **Development (Watch)**: `npm run dev`
  - Watches for changes and rebuilds incrementally.
- **Format Code**: `npm run format`
  - Uses `prettier` to format `.ts` and `.md` files.
- **Lint Code**: `npm run lint`
  - Uses `eslint`.
- **Release**: `npm run release`
  - script to automate release process.

### Conventions

- **Style**: Code is formatted using **Prettier**.
- **Linting**: Enforced via **ESLint** (`eslint-plugin-obsidianmd`).
- **Typings**: Uses `obsidian-typings` for type safety against the Obsidian API.
- **Imports**: Relative imports are used within `src/`.
