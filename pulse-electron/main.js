const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  // Load the local dashboard (defaults to bundled index.html)
  win.loadFile(path.join(__dirname, 'index.html'))

  // Open devtools when ELECTRON_DEBUG=true
  if (process.env.ELECTRON_DEBUG) win.webContents.openDevTools()
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})

// Simple IPC example to open local server
ipcMain.handle('open-local-dashboard', async (event, port) => {
  const url = `http://localhost:${port}`
  const { shell } = require('electron')
  await shell.openExternal(url)
  return { ok: true, url }
})
