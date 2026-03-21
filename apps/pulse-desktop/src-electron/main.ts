import { app, BrowserWindow, Menu, Tray, nativeImage, shell } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isDev = !app.isPackaged;

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let quitting = false;

function getRendererEntry(): string {
  if (isDev) {
    return 'http://127.0.0.1:4173';
  }

  return path.resolve(__dirname, '../dist-renderer/index.html');
}

async function loadRenderer(window: BrowserWindow): Promise<void> {
  const entry = getRendererEntry();

  if (isDev) {
    await window.loadURL(entry);
    window.webContents.openDevTools({ mode: 'detach' });
    return;
  }

  await window.loadFile(entry);
}

function showMainWindow(): void {
  if (!mainWindow) {
    return;
  }

  if (mainWindow.isMinimized()) {
    mainWindow.restore();
  }

  mainWindow.show();
  mainWindow.focus();
}

function createTray(): void {
  if (tray) {
    return;
  }

  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);
  tray.setToolTip('Pulse — MedClaw Desktop');
  tray.setContextMenu(
    Menu.buildFromTemplate([
      {
        label: 'Open Pulse',
        click: () => showMainWindow(),
      },
      {
        label: 'Quit',
        click: () => {
          quitting = true;
          app.quit();
        },
      },
    ])
  );
  tray.on('click', showMainWindow);
}

function createWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1100,
    minHeight: 760,
    backgroundColor: '#08111f',
    title: 'Pulse — MedClaw Desktop',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.resolve(__dirname, './preload.js'),
    },
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: 'deny' };
  });

  window.on('close', (event) => {
    if (quitting || process.platform === 'darwin') {
      return;
    }

    event.preventDefault();
    window.hide();
  });

  void loadRenderer(window);
  return window;
}

const singleInstance = app.requestSingleInstanceLock();

if (!singleInstance) {
  app.quit();
} else {
  app.on('second-instance', () => {
    showMainWindow();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createTray();
    mainWindow = createWindow();

    app.on('activate', () => {
      if (mainWindow === null) {
        mainWindow = createWindow();
        return;
      }

      showMainWindow();
    });
  });
}

app.on('before-quit', () => {
  quitting = true;
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
