const { contextBridge, ipcRenderer } = require('electron/renderer')

contextBridge.exposeInMainWorld('electronBackend', {
  openWebSocket: () => ipcRenderer.invoke('openWebSocket'),
  setChannel: (newChannel) => ipcRenderer.invoke('setChannel', newChannel),
  getChannel: () => ipcRenderer.invoke('getChannel'),
  onChannelChange: (callback) => ipcRenderer.on('channelChange', (_event, value) => callback(value)),
  onMessageReceived: (callback) => ipcRenderer.on('messageReceived', (_event, message) => callback(message))
})
