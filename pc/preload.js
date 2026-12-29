// Ce que la version PC ajoute au jeu : quitter, et l'affichage (la fenêtre est à nous, gardée d'une page à l'autre).
// Le hub (site/src/js/10-hub.js) et le réglage Affichage (shared/js/38-affichage.js) s'en servent ; ailleurs window.LB_PC n'existe pas.
const { contextBridge, ipcRenderer } = require('electron');

let mode = ipcRenderer.sendSync('screen-get');
const suite = [];
ipcRenderer.on('screen-change', (e, v) => { mode = v; suite.forEach(f => f()); });

contextBridge.exposeInMainWorld('LB_PC', {
  quit: () => ipcRenderer.send('quit'),
  saveLoad: () => ipcRenderer.sendSync('save-load'),                       // { prog, reg : {etat, cles}, cree } : les clés lb-… des deux fichiers (pc/sauvegarde.js)
  saveWrite: (prog, reg) => ipcRenderer.send('save-write', { prog, reg }),  // réécrit les deux fichiers (shared/js/04-sauvegarde.js)
  screen: () => mode,
  setScreen: v => { mode = v; ipcRenderer.send('screen-set', v); },
  onScreen: f => { suite.push(f); }
});
