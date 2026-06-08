const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 720,
    fullscreen: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');
  // mainWindow.webContents.openDevTools(); // uncomment for debugging
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Handle game switching
ipcMain.on('launch-game', (event, game) => {
  let file = 'index.html'; // default
  if (game === 'racer') file = 'hand-racer.html';
  else if (game === 'bowling') file = 'hand-bowling.html';
  else if (game === 'fruit') file = 'hand-slash.html';

  mainWindow.loadFile(file);
});