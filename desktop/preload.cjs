const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('valleDesktop', {
  store: { get: k => ipcRenderer.sendSync('store-get', k), set: (k, v) => ipcRenderer.sendSync('store-set', k, v) },
  achievement: id => ipcRenderer.send('achievement', id),
  fullscreen: () => ipcRenderer.send('fullscreen')
});
