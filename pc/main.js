// Version PC : la même site/ que le web et l'APK (copiée dans www/ à la fabrication), dans une fenêtre Electron.
const { app, BrowserWindow, Menu, ipcMain, protocol, net, powerSaveBlocker } = require('electron');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const sauvegarde = require('./sauvegarde');

const WWW = path.join(__dirname, 'www');
const ORIGINE = 'app://lumenbell';
// La même règle de sécurité que l'APK (.github/workflows/android.yml), posée en en-tête : les pages ne sont pas retouchées.
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
let fenetre = null;

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); // musique du hub sans clic, comme sur l'APK

// Affichage, gardé d'un lancement à l'autre :
//   plein   : plein écran, devant tout (notifications comprises) tant que le jeu a la main ;
//   bord    : fenêtré plein écran (sans bordure), les autres fenêtres peuvent passer devant ;
//   fenetre : une fenêtre ordinaire.
const MODES = ['plein', 'bord', 'fenetre'];
const reglage = () => path.join(app.getPath('userData'), 'ecran.json');
let mode = 'fenetre', dernierPlein = 'plein';
function lis() { try { const m = JSON.parse(fs.readFileSync(reglage(), 'utf8')).mode; if (MODES.includes(m)) mode = m; } catch (e) {} }
function devant() { if (fenetre) fenetre.setAlwaysOnTop(mode === 'plein' && fenetre.isFocused(), 'screen-saver'); }
function affiche(m) {
  if (!fenetre || !MODES.includes(m)) return;
  mode = m; if (m !== 'fenetre') dernierPlein = m;
  try { fs.writeFileSync(reglage(), JSON.stringify({ mode })); } catch (e) {}
  fenetre.setFullScreen(m !== 'fenetre'); devant();
  fenetre.webContents.send('screen-change', mode);
}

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
  w.once('ready-to-show', () => { w.maximize(); w.show(); affiche(mode); });
  w.on('leave-full-screen', () => { if (mode !== 'fenetre') affiche('fenetre'); }); // sorti du plein écran par Windows
  w.on('focus', devant); w.on('blur', devant); // Alt+Tab reste possible
  w.on('closed', () => { fenetre = null; });
  wc.setWindowOpenHandler(() => ({ action: 'deny' }));
  wc.on('will-navigate', (e, url) => { if (!url.startsWith(ORIGINE + '/')) e.preventDefault(); });
  wc.on('before-input-event', (e, t) => { // F11 et Alt+Entrée, comme la plupart des jeux PC
    if (t.type === 'keyDown' && !t.isAutoRepeat && (t.key === 'F11' || (t.alt && t.key === 'Enter'))) { e.preventDefault(); affiche(mode === 'fenetre' ? dernierPlein : 'fenetre'); }
  });
  // La signature de Pandasylum d'abord (site/src/depart/), une fois par lancement ; une version sans elle (démo) ouvre le hub.
  w.loadURL(ORIGINE + (fs.existsSync(path.join(WWW, 'depart.html')) ? '/depart.html' : '/index.html'));
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (fenetre) { if (fenetre.isMinimized()) fenetre.restore(); fenetre.focus(); } });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle('app', sert);
    lis();
    ipcMain.on('screen-get', e => { e.returnValue = mode; });
    ipcMain.on('screen-set', (e, m) => affiche(m));
    // Sauvegarde : lue d'un bloc au chargement de chaque page (sendSync), réécrite par la page quand elle change (pc/sauvegarde.js)
    ipcMain.on('save-load', e => { const d = app.getPath('userData'); e.returnValue = sauvegarde.charge(d); });
    ipcMain.on('save-write', (e, m) => { if (!m || typeof m !== 'object') return; const d = app.getPath('userData'); if (m.prog) sauvegarde.ecris(d, 'prog', m.prog); if (m.reg) sauvegarde.ecris(d, 'reg', m.reg); });
    ipcMain.on('quit', () => app.quit());
    powerSaveBlocker.start('prevent-display-sleep'); // l'écran reste allumé quand on joue à la manette
    ouvre();
  });
  app.on('window-all-closed', () => app.quit());
}
