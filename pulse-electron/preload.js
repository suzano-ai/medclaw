const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('pulse', {
  openLocalDashboard: (port = 3000) => ipcRenderer.invoke('open-local-dashboard', port)
})
