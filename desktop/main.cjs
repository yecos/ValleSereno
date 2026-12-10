// App de escritorio para Steam (Windows, Mac, Linux). Requiere: npm i -D electron  y, para Steam, npm i steamworks.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
let steam = null;
try { steam = require('steamworks.js').init(Number(process.env.STEAM_APP_ID || 480)); } catch { /* sin Steam: modo escritorio normal */ }
const saveDir = () => path.join(app.getPath('userData'), 'saves');
ipcMain.on('store-get', (e, k) => { try { e.returnValue = fs.readFileSync(path.join(saveDir(), k + '.json'), 'utf8'); } catch { e.returnValue = null; } });
ipcMain.on('store-set', (e, k, v) => { fs.mkdirSync(saveDir(), { recursive: true }); fs.writeFileSync(path.join(saveDir(), k + '.json'), v); e.returnValue = true; });
ipcMain.on('achievement', (e, id) => { try { steam && steam.achievement.activate(id); } catch {} });
function create() {
  const win = new BrowserWindow({ width: 1280, height: 800, backgroundColor: '#1e3a1a', autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'preload.cjs') } });
  ipcMain.on('fullscreen', () => win.setFullScreen(!win.isFullScreen()));
  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
