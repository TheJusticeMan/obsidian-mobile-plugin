# Changelog

All notable changes to the Mobile UX plugin will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1] - 2026-12-29

### Fixed

- **Bottom-edge swipe actions**: Require one-finger swipes to start at the bottom of a scrollable note before running the configured bottom pull-up command.
- **Settings migration**: Preserve existing 2.0.0 swipe-action command assignments while migrating to the unified command settings.

### Changed

- **Quick actions terminology**: Renamed FAB settings and labels to "Quick actions" throughout the interface.
- **Settings**: Combined quick action and swipe-action command assignments in a unified command settings section.

## [2.0.0] - 2026-12-28

### Added

- **Swipe actions**: Added configurable touch actions for one-finger swipes up from the bottom of a note and two-finger swipes up or down in the mobile workspace.
- **Swipe feedback**: Added visual progress indicators for supported swipe actions.
- **Sidebar navigation**: Added tab labels and haptic feedback when changing the active sidebar pullout selection.
- **Settings**: Rebuilt the settings tab around FAB events, gestures, swipe actions, and general behavior.
- **Gesture indicators**: Added a small plus marker at the start of gesture drawings.
- **FAB icon**: The FAB now uses the icon from the command assigned to a single press.
- **Gesture assignment**: New gestures open the command picker directly, without an intermediate confirmation modal.
- **Compatibility**: Updated the minimum supported Obsidian version to 1.16.2.

### Changed

- **Rewrite**: Rebuilt the plugin around a smaller interaction layer focused on FAB gestures, swipe actions, and sidebar navigation.
- **FAB**: Replaced per-leaf FAB instances with one persistent FAB at the document level and made the visibility setting control its lifecycle.
- **FAB actions**: Removed the recording-mode hold/release handlers and retained the press, long-press/context-menu, and gesture flows.
- **Swipe actions**: Replaced workspace swipe-event handling with direct touch tracking for more reliable recognition and visual feedback.
- **Sidebar pullout**: Simplified the pullout UI, added tab labels, and tied gesture listeners and cleanup to Obsidian `Component` lifecycle.
- **Gesture settings**: Reworked gesture editing and command assignment flows; minimum gesture length remains configurable.
- **Gesture management**: Gesture commands remain visible in settings, with reassign and delete actions. Select `None` when reassigning to delete a gesture. New gestures are created directly from the FAB; gesture drawings are not edited from settings.
- **Settings controls**: FAB event and swipe action rows now show their current command and use a pencil action for assignment or selecting `None` to clear it.
- **FAB styles**: Simplified FAB positioning and removed extra FAB shadows and interactive pseudo-state styling.
- **Dependencies**: Updated build, linting, TypeScript, and Obsidian dependencies for the rewrite and removed the unused throttle package.

### Resolved issues

- #62 - Replaced per-leaf FAB instances with a persistent document-level FAB so the button remains available after restart and tab changes.
- #64 - Kept gestures visible in settings after they are created, with reassign and delete actions available.
- #66 - Removed the legacy toolbar and FAB layout architecture that conflicted with Obsidian's native mobile interface.
- #65 - Removed the legacy toolbar implementation responsible for the editor scroll incompatibility with Obsidian 1.16.2.
- #63 - Added a larger plus marker at the beginning of gesture drawings in settings.
- #42 - FAB appearance now follows the icon assigned to the FAB press command.
- #50 - Added configurable two-finger swipe actions and a configurable one-finger swipe up action from the bottom of a note.
- #49 - Native Obsidian tab navigation is now the replacement for plugin-managed tab switching.
- #44 - The persistent rewrite FAB no longer uses the old overlapping per-leaf FAB layout.

### Removed

- **Toolbars**: Removed the context-aware toolbar system, toolbar editor, toolbar bindings, and toolbar commands.
- **Tabs**: Removed the mobile tab switcher gestures and the native mobile-navbar tab-swipe integration.
- **Tablet mode**: Removed the tablet-mode controls and cursor/selection command helpers.
- **Recording and wake lock**: Removed FAB recording-mode commands and the wake-lock implementation.
- **Legacy navigation**: Removed hide-native-navigation controls and the old settings-navigation and sortable toolbar modules.
- **Gesture confirmation**: Removed the gesture confirmation dialog and command-confirmation setting in favor of direct command assignment.

### Why these features are no longer needed

Obsidian 1.16.2 introduced native mobile capabilities that replace several features previously maintained in this plugin, as described in the [Obsidian 1.16 Mobile changelog](https://obsidian.md/changelog/2026-12-22-mobile-v1.16.2/):

- **Context-aware toolbars**: Obsidian now provides a configurable **Editor toolbar**, plus contextual buttons for lists, tables, code blocks, and callouts. The built-in editor commands and formatting keyboard also cover most cursor, selection, formatting, and block-editing workflows previously registered by the plugin.
- **Tab navigation gestures**: Obsidian now switches tabs by swiping along the bottom navigation bar and provides native tab-switcher behavior. This removes the need for the plugin's custom tab swipe, reorder, and layout-polling code.
- **Native navigation controls**: Navigation buttons can now be customized and reordered in **Settings -> Interface -> Navigation**. Obsidian also provides native full-screen and floating-navigation behavior, covering the custom hide-navigation and phone/tablet layout helpers.
- **Capture and attachments**: Obsidian now includes Quick Capture and Voice Capture, while the editing toolbar attachment menu supports inserting photos, scans, drawings, and other attachments. These native workflows replace the plugin's recording mode and custom attachment helpers.
- **Simplified sidebar integration**: Native mobile interface menus move sidebar view buttons into the **More options** menu next to the view switcher. This reduces the need for a custom sidebar overlay while keeping the plugin's pullout as a focused optional shortcut.

The rewrite keeps the features that remain plugin-specific: custom FAB commands, drawn gesture recognition, configurable swipe actions, and haptic feedback.

### Forking the previous implementation

The 1.x implementation remains available in the Git history for anyone who still relies on the removed features or wants to maintain them independently. If you would like to preserve and extend the old toolbar, tab, tablet-mode, or recording workflows, you are welcome to fork this repository and continue developing that implementation.

## [1.10.6] - 2026-11-13

### Fixed

- **FAB**: Preserve tap and long-press activation by delaying touch cancellation until a gesture crosses the configured minimum length. (Fixes #60)

## [1.10.5] - 2026-11-07

### Changed

- **Toolbar**: The edit button now opens Mobile UX settings instead of a separate toolbar editor, keeping reordering in the settings menu. (Refs #52)

### Fixed

- **Swipe actions**: Subscribe to the workspace swipe event instead of wrapping `workspace.trigger`, preserving arguments for multi-argument events such as paste. (Fixes #58)

## [1.10.4] - 2026-11-06

### Fixed

- **Toolbar**: Prevented pointer taps from focusing toolbar buttons and removed post-command editor refocusing, preserving the expected keyboard and caret behavior for context-toolbar actions. (Fixes #48, #51)
- **Toolbar**: Preserved editor context and editing state for toolbar actions in embedded editors. (Fixes #53)

## [1.10.3] - 2026-09-04

### Fixed

- **Gestures**: Hardened gesture-path parsing to safely ignore empty or invalid paths instead of throwing, preventing gesture detection and settings-view crashes.
- **Settings**: Updated new-gesture creation flow to only persist gestures after a drawing is saved, preventing empty placeholder entries that could appear as missing settings after restart.

### Docs

- **README**: Clarified tab-switcher deprecation status and quick-tab navigation behavior to reduce confusion around "phantom tabs" when non-note leaves are listed.

## [1.10.2] - 2026-09-01

### Removed

- **Tabs**: Removed the mobile tab switcher swipe-to-close and drag-to-reorder gesture integration, along with the layout polling used to attach those handlers, because native support now covers that workflow.

### Fixed

- **Toolbar**: Limited the active-view fallback to `FileView` instead of any `View`, preventing toolbar instances from attaching to incompatible workspace views.

## [1.10.1] - 2026-08-31

### Fixed

- **Toolbar**: Simplified toolbar tracking to key off `View` instead of `Editor`, fixing stale toolbar instances when views are reused or the active editor changes without a view change.
- **Toolbar**: Removed unused `Editor` import and redundant `editorOuter`/`newElement`/`viewMap` accessors, replacing them with a unified `activeView` getter and `createToolbarElement` method.
- **Internal**: Simplified `toolbarMap` type from `WeakMap<Editor, { element, view, eView }>` to `WeakMap<View, HTMLElement>`, reducing indirection and potential for stale references.

## [1.10.0] - 2026-08-31

### Fixed

- **Toolbar**: Fixed context-aware toolbar command aggregation so the active toolbar commands update correctly when multiple matching contexts are active, including the default and selection states. (Fixes #41)
- **Toolbar**: Fixed editor focus returning to the content area after toolbar actions so selections and searches keep working without extra taps when the active element is still inside the toolbar. (Fixes #39)
- **Settings**: Fixed stale settings registration and default toolbar context ordering so the mobile settings UI stays consistent and toolbar configuration loads reliably. (Fixes #43)

## [1.9.3]

### Added

- **Toolbar**: Added a new `Keyboard closed` context so toolbars can be configured to appear only when the mobile keyboard is dismissed. (Fixes #40)

### Fixed

- **Toolbar**: Fixed toolbar refresh behavior so context toolbars update more reliably when the viewport resizes or editor focus changes.
- **Toolbar**: Fixed toolbar mounting and cleanup so context toolbars attach more reliably inside canvas cards and avoid stale instances. (Fixes #46)
- **Styles**: Fixed context toolbar spacing for fullscreen-disabled and floating navigation layouts. (Fixes #45)

## [1.9.2] - 2026-06-04

### Added

- **Gestures**: Added an advanced setting to control the minimum drag length required for gesture recognition.
- **FAB**: Added top-middle and bottom-middle floating action button position options, plus distance-from-edge controls through the Style Settings plugin. (Fixes #37)

### Fixed

- **FAB**: Fixed floating action button gesture recognition to respect the configured minimum gesture length instead of using a hardcoded threshold, making shorter gestures easier to trigger. (Fixes #38)
- **FAB**: Fixed floating action button positioning variables so Style Settings-based FAB placement works more consistently with raised and hidden navigation states.

## [1.9.1] - 2026-06-02

### Changed

- **Documentation**: Updated plugin name to "Mobile UX" for consistency across documentation and code.

## [1.9.0] - 2026-05-24

### Added

- **Navigation**: Added a compact side pullout rail for quickly switching sidebar tabs with swipe gestures.
- **Sidebar**: Added quick actions in the side pullout for opening Settings from the left sidebar and Tabs from the right sidebar when needed.

### Changed

- **Sidebar**: Replaced the older swipe-past overlay flow with a simpler side pullout interaction that is easier to maintain.
- **FAB**: Updated floating action button positioning to respect raised and hidden mobile navigation states for both top and bottom placements.
- **Internal**: Moved sidebar gesture cleanup onto Obsidian `Component` lifecycle hooks so transient listeners, timers, and DOM nodes are released reliably.

### Fixed

- **Gestures**: Prevented sidebar swipe gesture listeners and close-animation timers from lingering across interrupted gestures or plugin unloads.

## [1.8.3] - 2026-05-16

### Added

- **Plugin**: Uses style settings plugin.
- **FAB**: Added settings for Floating Action Button position with options for all corners.
- **FAB**: Added class-toggle setting to hide FAB dragline.
- **Styles**: Updated FAB styles to support new positioning options.

### Changed

- **Internal**: Updated dependencies for improved stability and compatibility.

## [1.8.2] - 2026-05-15

### Changed

- **Internal**: Scoped DOM, timer, and event-listener access to `window.activeDocument` and `window.*` helpers across FAB, gestures, sidebar swipe, tablet mode, toolbar, search, and attachment flows for safer mobile-window behavior.
- **Internal**: Tightened plugin initialization and type handling for toolbar, search, gesture, and settings code to reduce undefined-state issues and improve TypeScript safety.
- **Build**: Replaced `builtin-modules` with Node's native `builtinModules` in the esbuild config and refreshed lint/build dependencies.
- **Build**: Update release workflow to include artifact attestations and improve formatting.

### Fixed

- **Commands**: Hardened the file-menu command so it only runs for markdown views and falls back cleanly when the native button is unavailable.
- **Gestures**: Cleaned up gesture listener registration and removal so active-document handlers are attached and released consistently.

## [1.8.1] - 2026-02-02

### Added

- **Gestures**: Added ability to edit and redraw gestures for existing commands.
- **Gestures**: Added "Add new gesture command" button to easily create custom gestures.
- **Settings**: Added visual preview of gestures in settings.

### Changed

- **Settings**: Renamed "Hide FAB when keyboard is open" setting to "Hide floating action button when keyboard is open" for clarity.
- **Internal**: Refactored Toolbar Editor into a dedicated view component for better maintainability.

### Fixed

- **Navigation**: Improved reliability of tab switcher state tracking.

## [1.8.0] - 2026-01-27

### Added

- **Navigation**: Added options to hide native top and bottom navigation bars for a cleaner interface. (Fixes #32)
- **Commands**: Added new commands: "Open tab switcher", "Open ribbon menu", and "Open file menu".
- **FAB**: Added setting to automatically hide the FAB when the keyboard is visible (Fixes #33).

### Fixed

- **Gestures**: Fixed event propagation issues during drag gestures (Fixes #34).

## [1.7.5] - 2026-01-19

### Fixed

- Revised description for the floating action button setting in settings.ts.
- Simplified the onChange handler for toolbar selection in ToolbarEditor.

## [1.7.1] - 2026-01-19

### Fixed

- Corrected FAB and toolbar bottom positioning calculations to ensure proper layout on mobile devices.

## [1.7.0] - 2026-01-19

### Added

- `SortableList` component: drag-and-drop support for settings and improved tab management.
- `InsertMultipleAttachments` utility: bulk attachment insertion.
- New `cursor-commands.ts`: dedicated file for cursor and selection commands.
- New settings: toolbar visibility toggle and FAB record start/stop options.

### Changed

- Refactor: moved feature modules into `src/features` and utilities into `src/utils` for clearer project structure.
- Refactor: replaced direct style manipulation with `setCssProps` for more consistent styling.
- Updated FAB positioning and toolbar styles; changed default command icon to `circle-question-mark` and adjusted minimum app version.
- Internal: improved `FABManager` and `MobilePlugin` readability and performance; updated `keepInTabletMode` platform handling.

### Fixed

- Adjusted FAB positioning and toolbar padding for improved mobile layout.
- Fixed toolbar swipe-to-expand reliability (Fixes #29).
- Fixed bottom positioning and platform/tablet mode handling.

### Docs

- Updated README with new settings, search improvements, Sidebar Navigation documentation, and Tabs view enhancements.

## [1.6.0] - 2025-12-30

### Added

- **Sidebar Navigation**: Added a new "Swipe Past Side Split" gesture.
  - Allows users to switch between sidebar tabs (e.g., File Explorer, Search, Backlinks) by swiping from the edge of the screen when the sidebar is open.
  - Shows an overlay with icons and titles for available sidebar tabs.
- **Tabs View**: Enhanced the Tabs view UI.
  - Tabs now display icons matching their content.
  - Added a close button (X) to each tab item for quick closing.
  - Improved layout and styling for better touch targets.

### Changed

- **Mobile Search**: Improved search input behavior.
  - The search input now automatically regains focus when scrolling back to the top of the results list.
- **Internal**: Refactored `keepInTabletMode` component into a dedicated file for better code organization.
- **Internal**: Refactored `TabsLeaf` to share styling components with the new sidebar navigation feature.
- **Internal**: Refactored `SideSplitSwipeElement` to remove dependency on Obsidian `Modal` class, using a custom lightweight overlay instead.

## [1.5.0] - 2025-12-24

### Added

- **Tabs**: Added automatic activation of tabs view on plugin enable.
- **Documentation**: Added comprehensive TSDoc comments to all classes in the source code for improved maintainability and developer experience.
- **Settings**: Added a dedicated settings tab for mobile plugin configuration, allowing users to customize toolbar visibility, FAB actions, haptic feedback, and tablet mode directly from the Obsidian editor.
- **Commands**: Added new command "Open settings editor view" for quick access.

### Fixed

- **Toolbar**: Fixed toolbars appearing inside table cells when editing table content. Toolbars now consistently render at the workspace-leaf-content level, outside of nested DOM structures.
  - Enhanced toolbar lifecycle management with WeakMap tracking by Editor instance
  - Improved container resolution using `activeEditor.editor.containerEl`
  - Added proper cleanup logic to prevent duplicate toolbars when switching editors
  - Extracted helper methods to reduce code duplication and improve maintainability
  - Fixed memory leaks by ensuring toolbar elements are removed on plugin unload
- **Search**: Fixed async methods without await expressions in MobileSearchLeaf to prevent potential race conditions.
  - Readded search result update method and toggle for showing tabs in search view
  - Updated default settings to disable tab visibility in search view

### Changed

- **Toolbar**: Refactored toolbar management system to use Editor instead of MarkdownView/MarkdownFileInfo for more accurate tracking.
  - Moved `toolbarMap` to plugin main.ts for centralized management
  - Changed WeakMap type to `WeakMap<Editor, { el: HTMLElement; view: EditorView }>` for better tracking
  - Improved cleanup logic to use mapped toolbar elements for removal
  - Added explicit validation for activeEditor and container existence

## [1.4.2] - 2025-12-21

### Changed

- **Search**: Improved selection command bar layout and visibility.

### Fixed

- **Toolbar**: Fixed text hidden under the toolbar.

## [1.4.1] - 2025-12-20

### Fixed

- **Search**: Fixed search pane padding issue by removing padding from the search view.

## [1.4.0] - 2025-12-20

### Added

- **Tabs**: Added a new "Tabs" view that displays a list of open tabs for quick navigation.
- **Tabs**: Added "Open tabs" command to open the new Tabs view.
- **Search**: Added folder selection mode. Pressing Backspace on an empty search input toggles between file and folder selection modes. Exiting folder mode with backspace clears the current folder filter.
- **Search**: Added confirmation dialog when deleting multiple files to prevent accidental deletions.

### Fixed

- **FAB**: Fixed an issue where the Floating Action Button would not appear on some leaves by ensuring it is initialized for all root leaves.
- **Gestures**: Updated tab gestures to only iterate over root leaves, improving performance and correctness.

### Changed

- **Internal**: Renamed `mobile-search-leaf.ts` to `MobileSearchLeaf.ts` for consistency.
- **Internal**: Removed `throttleWithInterval.ts` utility and replaced it with the `apocalypse-throttle` package.

## [1.3.2] - 2025-12-20

### Fixed

- **FAB**: Fixed FAB appearing on navigator leaves.

## [1.3.1] - 2025-12-19

### Fixed

- **Search**: Fixed search pane opening empty after scrolling and reopening by resetting scroll position to prevent race conditions during initial render.
- **FAB**: Fixed FAB not appearing on some leaves by ensuring FABs are created for all leaves when no active leaf is provided.

## [1.3.0] - 2025-12-15

### Added

- **Gestures**: Added mobile tab gestures for swiping to close tabs and drag-and-drop to reorder/merge leaves in the tab switcher.
- **Search**: Added option to show open tabs in the mobile search view for quick navigation.
- **Settings**: Added built-in toolbar toggle to settings for enabling/disabling Obsidian's native mobile toolbar.
- **Styles**: Updated styles to improve toolbar appearance and compatibility with built-in toolbar toggle.
- **Toolbar**: Significantly expanded context-aware toolbars.
  - Added new toolbars: `Table actions`, `Heading actions`, `Code block actions`, `Blockquote actions`, `Link actions`, `Selection`, and `All commands`.
  - Added support for new contexts: `task`, `heading`, `code-block`, `table`, `blockquote`, and `link`.
  - Added many new commands to default toolbars for better mobile accessibility.
  - Added custom icons for heading and table commands.

### Changed

- **Toolbar**: Improved toolbar rendering logic and context detection prioritization.
- **Toolbar**: Renamed `showTooltip` to `renderToolbar` for clarity.

### Fixed

- **Search**: Fixed search panel menu selection logic to correctly reflect file count and selection state.
- **Performance**: Updated `throttleWithInterval` to prevent overlapping executions of async callbacks, ensuring smoother search and scroll handling.

## [1.2.4] - 2025-12-15

### Added

- **Tablet Mode**: Added icon to "Toggle keep in tablet mode" command.
- **Toolbar**: Added default icon fallback for commands without icons.

### Changed

- **Refactoring**: Centralized `CommandManager` type definitions in `main.ts` and updated all files to use it, removing duplicate interfaces.
- **Search**: Renamed "Search" view to "Quick search".
- **Internal**: Improved type safety for accessing Obsidian's internal commands API.

### Fixed

- **Toolbar**: Added safety checks for tooltip creation to prevent potential errors.

## [1.2.2] - 2025-12-12

### Changed

- **Type Safety Improvements**: Replaced `any` type assertions with proper TypeScript interfaces
  - Added `ObsidianCommandsAPI` interface for accessing internal commands API
  - Added `ObsidianFileManagerAPI` interface for file manager operations
  - Added `NavigatorWithWakeLock` interface for Wake Lock API
  - Changed type assertions from `as any` to `as unknown as InterfaceName` for safer type narrowing
- **Code Quality**: Removed unnecessary `async` keywords from callbacks that don't use `await`
  - Updated event handlers in settings.ts (onClick, onChange callbacks)
  - Updated command callbacks in main.ts that don't perform async operations
- **Better Type Narrowing**: Improved TypeScript type predicates
  - Changed filter to use type predicate `f is TFolder` instead of type assertion

### Documentation

- Updated CHANGELOG.md to properly document version 1.2.1 changes

## [1.2.1] - 2025-12-11

### Changed

- **ESLint Migration**: Migrated from legacy `.eslintrc` to ESLint v9 flat config format (`eslint.config.mjs`)
- **Dependency Updates**: Updated ESLint and TypeScript dependencies for better compatibility
  - Updated TypeScript ESLint packages to version 8.49.0
  - Updated eslint to version 9.39.1
  - Removed legacy `.eslintrc` and `.eslintignore` files

### Fixed

- **Linting Errors**: Fixed all ESLint errors across the codebase
  - Improved type safety by removing unnecessary `any` type assertions
  - Fixed unsafe type access patterns with proper eslint-disable comments
  - Removed unused event parameters from `onChooseItem` callbacks
  - Cleaned up async function handling in event callbacks
  - Fixed Obsidian-specific linting issues using `eslint-plugin-obsidianmd`

### Code Quality

- Removed unnecessary eslint-disable comments throughout the codebase
- Improved TypeScript type assertions and narrowing
- Simplified callback signatures by removing unused parameters

## [1.2.0] - 2025-12-09

### Added

#### Mobile Search Plugin Extensibility

- **`files-menu` Event Support**: Mobile search selection mode now triggers Obsidian's `files-menu` event when multiple files are selected
  - Allows other plugins to extend the context menu with custom bulk actions
  - Triggers `file-menu` event for single file selection (matching Obsidian's native behavior)
  - Enables seamless integration with file management plugins
- **Dynamic Select All Button**: The select all button now intelligently toggles based on selection state
  - Shows "Select all" when some or no files are selected
  - Changes to "Deselect all" when all files are selected
  - Provides clear visual feedback and reversible action

### Changed

#### Mobile Search Selection Mode Improvements

- **Simplified Entry Method**: Replaced swipe gesture with context menu to enter selection mode
  - Long-press or right-click on any file card to enter selection mode and select that file
  - Removed 62 lines of swipe detection code for cleaner, more maintainable implementation
  - More intuitive and discoverable interaction pattern
- **Smart Menu Routing**: Context menu adapts based on selection count
  - 0 files selected → Automatically exits selection mode
  - 1 file selected → Shows single file menu with `file-menu` event
  - Multiple files selected → Shows multiple files menu with `files-menu` event
- **Lazy-Load Selection Support**: Files selected via "Select all" now properly show selection UI
  - Cards check selection state when rendered during scrolling
  - Ensures visual consistency for all selected files, even those not initially visible
  - Fixed issue where only first 10 files showed selection indicator

- **Removed Built-in Delete Action**: Bulk delete functionality removed from plugin
  - Allows file management plugins to provide their own delete implementations via `files-menu` event
  - Gives users and plugin developers full control over bulk actions
  - Maintains consistency with Obsidian's plugin extensibility model

### Fixed

- Selection state now persists correctly across infinite scroll boundaries
- Select all button text updates properly when selection changes
- Context menu positioning improved with optional event parameter handling

## [1.1.1] - 2025-12-09

### Fixed

- **Build Errors**: Fixed TypeScript compilation errors in mobile-search-leaf.ts
  - Made event parameter optional in `showMultipleFilesMenu()` method
  - Fixed ExtraButtonComponent onClick callback signature to match expected type `() => any`
  - Menu now shows at center screen position when no mouse event is provided
  - Maintains backwards compatibility with contextmenu event handling

## [1.1.0] - 2025-12-08

### Added

#### Mobile Search Selection Mode

- **Swipe-to-Select**: Swipe right on any search result card to enter selection mode
  - Intuitive gesture-driven selection for bulk operations
  - Visual feedback: card slides right (up to 80px) during swipe
  - Smart detection distinguishes horizontal swipes from vertical scrolls
  - Threshold: 50px horizontal movement within 500ms
- **Selection Command Bar**: Replaces search bar when in selection mode
  - **Cancel button**: Exit selection mode and return to search
  - **Select All button**: Select all visible search results at once
  - **Selection counter**: Live display showing "X selected"
  - **Three-dot menu (•••)**: Opens bulk actions menu
- **Dynamic Card Behavior**: Context-aware interaction modes
  - Normal mode: Click opens file, context menu shows file options
  - Selection mode: Click toggles selection, context menu on selected card shows bulk actions
- **Bulk Operations**: Multiple files menu with error handling
  - **Delete files**: Delete all selected files with per-file error handling
  - User feedback via Notice API showing success/failure counts
  - Graceful handling of partial failures
- **Visual Selection Indicators**
  - Selected cards display 2px border with `--accent` color
  - Box shadow with accent color for depth
  - Checkmark (✓) badge in top-right corner
  - Highlighted background color
  - Smooth transitions for visual feedback

### Changed

- Mobile search cards now support touch gesture detection for selection mode
- Search bar visibility toggles dynamically based on selection mode state
- Card click handlers now check selection mode before opening files

## [1.0.10] - 2025-12-07

### Fixed

- **Mobile Search Race Condition**: Fixed issue where search view would randomly appear empty on first open or when reopening with existing text
  - Added `isSearching` guard flag to prevent concurrent `performSearch()` executions
  - Multiple code paths (onOpen, IntersectionObserver, onResize) were triggering simultaneous searches
  - Results container was being cleared by competing async operations
  - Used try-finally block to ensure flag is always reset

- **Toolbar Expand Gesture Flickering**: Fixed flickering behavior when swiping to expand toolbar
  - Removed 300ms time constraint (`SWIPE_THRESHOLD_MS`) that was causing multiple toggles
  - Added `hasToggled` flag to ensure toolbar only toggles once per swipe gesture
  - Gesture now responds immediately when 30px swipe threshold is met

### Changed

- **Toolbar Layout Enhancement**: Toolbar now expands to full width when FAB is hidden
  - Uses CSS `:has()` pseudo-class to detect FAB presence
  - Toolbar automatically adjusts from `right: 86px` to `right: 10px` when FAB is disabled
  - Added smooth transitions for better UX

## [1.0.9] - 2025-12-06

### Added

#### Editor Navigation Commands

- **Cursor Navigation**: 4 new commands for precise cursor movement
  - `Up` - Move cursor up one line (icon: arrow-up)
  - `Down` - Move cursor down one line (icon: arrow-down)
  - `Left` - Move cursor left one character with line wrapping (icon: arrow-left)
  - `Right` - Move cursor right one character with line wrapping (icon: arrow-right)

#### Selection Commands

- **Selection Expand**: 2 commands to expand selection to word boundaries
  - `Expand down` - Extend selection to next word boundary or line end (icon: chevrons-down)
  - `Expand up` - Extend selection backward to previous word boundary (icon: chevrons-up)

- **Selection Contract**: 2 commands to shrink selection
  - `Shrink down` - Deselect text from end (icon: chevron-down)
  - `Shrink up` - Deselect text from start (icon: chevron-up)

- **Smart Selection**: 4 commands for intelligent text selection
  - `Select word` - Select word at cursor, finds next word if on whitespace (icon: text-cursor)
  - `Select sentence` - Select sentence at cursor, bounded by `.!?` (icon: type)
  - `Select line` - Select entire line including newline (icon: minus)
  - `Select all` - Select entire document (icon: file-text)

- **Progressive Selection**: Single command for expanding selection incrementally
  - `Select more` - Progressively expands: nothing → word → sentence → line → all (icon: maximize-2)

### Changed

#### Toolbar Improvements

- **Contextual Command Availability**: Toolbar buttons now hide when commands are unavailable
  - Added `isCommandAvailable()` function that evaluates `checkCallback` and `editorCheckCallback`
  - Improved UX by showing only relevant commands based on current context
  - Added error logging for debugging command availability issues

- **Toolbar Layout Fix**: Resolved FAB overlap issue
  - Set toolbar `right: 86px` and `max-width: calc(100% - 96px)`
  - Prevents toolbar buttons from being hidden behind the FAB

- **Swipe-to-Expand**: New gesture support for toolbar expansion
  - Added touchmove listener with configurable thresholds (30px distance, 300ms time)
  - Swipe up on toolbar to expand and show multiple rows
  - Adds `.is-expanded` class with flex-wrap for multi-row display
  - Prevents default scrolling behavior during gesture
  - Includes haptic feedback on expansion

#### Mobile Search Optimization

- **Performance Improvements**: File list updates only when drawer is open or focused
  - Added file system event listeners (create, delete, rename, modify)
  - Smart update logic prevents unnecessary updates when view is hidden
  - View state tracking via IntersectionObserver (>50% visibility threshold)
  - Focus/blur events track when search input is active
  - Reduces battery usage and CPU overhead on mobile devices

### Fixed

- Toolbar now properly respects command availability context
- All command names follow sentence case convention (first word capitalized only)
- ESLint configuration enhanced with `@typescript-eslint/no-explicit-any` enforcement
- npm install peer dependency conflicts resolved
  - Unified @typescript-eslint packages to version 5.62.0
  - Removed conflicting package versions

### Code Quality

- Removed all `console.log()` statements, replaced with `console.debug()`
- Removed unused variables (`selection`, `isSingleLine`)
- Installed and configured `eslint-plugin-obsidianmd` for Obsidian-specific linting
- All commands now include appropriate Lucide icons for better UX
- Extracted magic numbers as named constants for maintainability

## [1.0.8] - 2025-11-28

- added recording features that cna be linked with PureChatLLM

## [1.0.7] - 2025-11-27

### Fixed

- mobile-toolbar interfearing with the built in toolbar
- Better file context menu supporting new items on("file-menu)

## [1.0.6] - 2025-11-27

### Added

- **Mobile Search**: A new dedicated search view optimized for mobile devices.
  - Sticky search input field that stays at the top.
  - Infinite scrolling for search results (10 initial results, loads 50 more per batch).
  - File previews with caching for better performance.
  - Date display at the bottom corner of each preview (relative time like "Today", "Yesterday", or formatted date).
  - File context menu on long-press/right-click with options: Open in new tab, Open to the right, Delete, Copy file path.
  - Smart keyboard handling (dismisses on scroll).
  - Auto-focus when sidebar opens.
  - Shows all files sorted by modification time when no query is entered.

## [1.0.5] - 2025-11-27

### Added

- **Settings**: Toggle visibility for Floating Action Button (FAB) and Toolbars.
- **FAB**: Configurable actions for press and long-press events.

### Changed

- **Refactor**: Migrated FAB command settings to a new event-driven system.
- **Refactor**: Extracted gesture handling logic for better maintainability.
- **Styles**: Updated toolbar class names and added transitions.

## [1.0.4] - 2025-11-27

### Added

- **Tablet Mode**: New feature to force tablet UI on phones.
- Command: `Toggle Keep in tablet mode`.
- Automated code formatting with Prettier during build process.

## [1.0.3] - 2025-11-27

### Fixed

- Addressed all ESLint and code quality issues from automated plugin review.
- Improved code formatting and configuration.
- Performance and correctness improvements based on code review.

## [1.0.2] - 2025-11-27

### Fixed

- Resolved description mismatch issues.

## [1.0.1] - 2025-11-27

### Fixed

- Fixed plugin ID and description mismatch in manifest.

## [1.0.0] - 2024-11-27

### Added

#### Floating Action Button (FAB)

- Leaf-anchored FAB that stays within the editor container
- **Tap** action creates new note with auto-increment naming (Untitled.md, Untitled 1.md, etc.)
- **Long-press** (≥500ms) opens the command palette
- Haptic feedback on tap (10ms) and long-press (20ms)
- Auto-focus on editor after note creation
- Configurable home folder for new notes
- FolderSuggest modal for folder selection with fuzzy search

#### Gesture Support

- **Draw gestures** by dragging from the FAB to execute commands
- Custom gesture recognition system with pattern matching
- Visual feedback showing the drawn gesture path
- Assign any Obsidian command to a custom gesture
- Gesture patterns are normalized and resampled for accurate matching
- Modal prompt for assigning commands to new unrecognized gestures
- Optional confirmation dialog (can be skipped for faster workflow)
- Gestures persist across sessions

#### Context-Aware Toolbar

- Dynamic toolbar that adapts based on cursor position and selection
- 9 context types supported:
  - **Selection** - When text is selected
  - **List** - Inside bullet or ordered lists
  - **Task** - Inside task list items
  - **Heading** - On heading lines
  - **Code Block** - Inside code blocks
  - **Table** - Inside tables
  - **Blockquote** - Inside blockquotes
  - **Link** - On links
  - **Default** - Fallback when no specific context matches
- Two-section settings architecture:
  - **Toolbar Library** - Define reusable toolbars with custom commands
  - **Context Bindings** - Bind toolbars to contexts
- Auto-concatenation when multiple toolbars match the same context
- Icon support with Obsidian's built-in icons (Lucide)
- Custom icon override per command
- Toggle between icon and text display
- Horizontal scrolling for toolbars with many buttons
- Editor focus preservation after button press

#### Commands

- `Create new note` - Creates note in configured home folder
- `Toggle Wake Lock` - Keeps screen awake during editing

#### Haptic Feedback

- Toggle setting to enable/disable
- 10ms vibration on FAB tap and toolbar button clicks
- 20ms vibration on FAB long-press
- Automatic device support detection

#### Wake Lock

- Toggle command to keep screen awake
- Status bar indicator shows "🔒 Wake Lock Active" when enabled
- Automatic release on plugin unload
- Uses Web Wake Lock API

### Technical Details

- Uses CodeMirror 6 ViewPlugin for toolbar implementation
- Uses `syntaxTree.iterate()` for context detection
- Supports HyperMD list line class names at any nesting depth
- Defers layout reads with `requestAnimationFrame` to avoid CodeMirror update errors
- Anchors toolbar to workspace-leaf-content container (fixes table cell rendering issue)

### Fixed

- Toolbar no longer renders inside table cells
- Editor no longer loses focus when toolbar buttons are pressed
- Infinite toolbar element creation bug resolved
- FAB visibility on editor leaf changes

---
