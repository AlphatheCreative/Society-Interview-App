const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {

  mainWindow = new BrowserWindow({

    width: 1200,
    height: 850,

    minWidth: 900,
    minHeight: 650,

    backgroundColor: '#171717',

    autoHideMenuBar: true,

    title: 'Candidate Search',

    icon: path.join(__dirname, 'icon.png'),

    webPreferences: {

      nodeIntegration: false,
      contextIsolation: true,

      devTools: true
    }
  });

  mainWindow.loadFile('index.html');

  // OPTIONAL:
  // mainWindow.webContents.openDevTools();

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

}

app.whenReady().then(() => {

  createWindow();

  app.on('activate', () => {

    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }

  });

});

app.on('window-all-closed', () => {

  if (process.platform !== 'darwin') {
    app.quit();
  }

});