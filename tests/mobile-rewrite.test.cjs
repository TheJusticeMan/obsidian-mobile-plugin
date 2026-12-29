const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

function loadTypeScriptModule(relativePath, runtimeModules = {}) {
  const filePath = path.join(__dirname, '..', relativePath);
  const source = fs.readFileSync(filePath, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  const module = { exports: {} };
  const moduleRequire = id =>
    Object.hasOwn(runtimeModules, id) ? runtimeModules[id] : require(id);
  new Function('exports', 'require', 'module', outputText)(
    module.exports,
    moduleRequire,
    module,
  );
  return module.exports;
}

class TestComponent {
  registerDomEvent(element, eventName, callback) {
    element.listeners ??= {};
    element.listeners[eventName] = callback;
  }

  register(cleanup) {
    this.cleanup = cleanup;
  }
}

test('Quick actions gesture recognition preserves tap and handles touch drags', () => {
  const { GestureHandler } = loadTypeScriptModule(
    'src/utils/gesture-handler.ts',
    { obsidian: { addIcon() {} } },
  );
  const originalWindow = global.window;
  const originalMouseEvent = global.MouseEvent;
  const documentListeners = new Map();
  global.MouseEvent = class MouseEvent {};
  global.window = {
    activeDocument: {
      addEventListener: (type, listener, options) =>
        documentListeners.set(type, { listener, options }),
      removeEventListener: () => {},
    },
  };

  try {
    const element = {
      style: {},
      addEventListener() {},
      removeEventListener() {},
    };
    const handler = new GestureHandler({}, element, [], () => {}, false, {
      settings: { minGestureLength: 20 },
    });

    handler.startDrag({
      touches: [{ clientX: 10, clientY: 20 }],
    });

    assert.equal(documentListeners.has('touchmove'), true);
    assert.equal(documentListeners.get('touchmove').options.passive, false);
    handler.destroy();
  } finally {
    if (originalMouseEvent === undefined) delete global.MouseEvent;
    else global.MouseEvent = originalMouseEvent;
    if (originalWindow === undefined) delete global.window;
    else global.window = originalWindow;
  }
});

test('SwipeActions executes the configured two-finger swipe command', () => {
  const { SwipeActions } = loadTypeScriptModule(
    'src/features/swipe-actions.ts',
    { obsidian: { Component: TestComponent } },
  );
  const rootEl = {};
  const executedCommands = [];
  const app = {
    workspace: {
      onLayoutReady(callback) {
        callback();
      },
      rootSplit: { containerEl: rootEl },
    },
    commands: {
      executeCommandById: id => executedCommands.push(id),
    },
  };
  const plugin = {
    settings: {
      MobileCMDEvents: {
        'two-finger-swipe-down': 'test:swipe-down',
        'two-finger-swipe-up': 'test:swipe-up',
        'note-bottom-swipe-up': 'test:bottom-up',
      },
    },
  };

  const swipeActions = new SwipeActions(app, plugin);
  swipeActions.onload();

  rootEl.listeners.touchstart({
    touches: [
      { clientY: 100 },
      { clientY: 110 },
    ],
  });
  swipeActions.touchDistance = 100;
  swipeActions.touchDirection = 'down';
  rootEl.listeners.touchend();

  assert.deepEqual(executedCommands, ['test:swipe-down']);
});
