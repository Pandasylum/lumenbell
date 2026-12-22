// Version PC : la même site/ que le web et l'APK (copiée dans www/ à la fabrication), dans une fenêtre Electron.
const { app, BrowserWindow, Menu, ipcMain, protocol, net, powerSaveBlocker } = require('electron');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const WWW = path.join(__dirname, 'www');
const ORIGINE = 'app://lumenbell';
// La même règle de sécurité que l'APK (.github/workflows/android.yml), posée en en-tête : les pages ne sont pas retouchées.
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
let fenetre = null;

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); // musique du hub sans clic, comme sur l'APK

// Plein écran ou fenêtré : la fenêtre elle-même, gardé d'un lancement à l'autre.
const reglage = () => path.join(app.getPath('userData'), 'ecran.json');
const etaitPlein = () => { try { return JSON.parse(fs.readFileSync(reglage(), 'utf8')).plein === true; } catch (e) { return false; } };
const garde = plein => { try { fs.writeFileSync(reglage(), JSON.stringify({ plein })); } catch (e) {} };

async function sert(requete) {
  let chemin = path.join(WWW, decodeURIComponent(new URL(requete.url).pathname));
  if (chemin !== WWW && !chemin.startsWith(WWW + path.sep)) return new Response(null, { status: 403 });
  if (chemin === WWW || chemin.endsWith(path.sep)) chemin = path.join(chemin, 'index.html');
  try {
    const r = await net.fetch(pathToFileURL(chemin).toString());
    const entetes = new Headers(r.headers);
    if (chemin.endsWith('.html')) entetes.set('Content-Security-Policy', CSP);
    return new Response(r.body, { status: r.status, headers: entetes });
  } catch (e) { return new Response(null, { status: 404 }); }
}

function ouvre() {
  fenetre = new BrowserWindow({
    width: 1280, height: 720, minWidth: 960, minHeight: 600, // sous ces tailles le jeu passerait à la mise en page téléphone
    useContentSize: true, show: false, backgroundColor: '#000000', title: 'LumenBell',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, devTools: !app.isPackaged }
  });
  const w = fenetre, wc = w.webContents;
  w.once('ready-to-show', () => { if (etaitPlein()) w.setFullScreen(true); else w.maximize(); w.show(); });
  w.on('enter-full-screen', () => { garde(true); wc.send('ecran-change', true); });
  w.on('leave-full-screen', () => { garde(false); wc.send('ecran-change', false); });
  w.on('closed', () => { fenetre = null; });
  wc.setWindowOpenHandler(() => ({ action: 'deny' }));
  wc.on('will-navigate', (e, url) => { if (!url.startsWith(ORIGINE + '/')) e.preventDefault(); });
  wc.on('before-input-event', (e, t) => { // F11 et Alt+Entrée, comme la plupart des jeux PC
    if (t.type === 'keyDown' && !t.isAutoRepeat && (t.key === 'F11' || (t.alt && t.key === 'Enter'))) { e.preventDefault(); w.setFullScreen(!w.isFullScreen()); }
  });
  w.loadURL(ORIGINE + '/index.html');
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (fenetre) { if (fenetre.isMinimized()) fenetre.restore(); fenetre.focus(); } });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle('app', sert);
    ipcMain.on('ecran-etat', e => { e.returnValue = !!fenetre && (fenetre.isFullScreen() || etaitPlein()); });
    ipcMain.handle('ecran-mets', (e, plein) => { if (fenetre) fenetre.setFullScreen(plein === true); });
    powerSaveBlocker.start('prevent-display-sleep'); // l'écran reste allumé quand on joue à la manette
    ouvre();
  });
  app.on('window-all-closed', () => app.quit());
}
