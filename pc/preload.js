// Le jeu demande le plein écran comme dans un navigateur ; ici c'est la fenêtre qui passe en plein écran, et elle y reste
// d'une page à l'autre (hub, chapitres). shared/js/38-affichage.js ne change pas.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.executeInMainWorld({
  func: (depart, mets, ecoute) => {
    let plein = depart;
    Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, get: () => true });
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => (plein ? document.documentElement : null) });
    Element.prototype.requestFullscreen = () => mets(true);
    document.exitFullscreen = () => mets(false);
    ecoute(v => { if (v !== plein) { plein = v; document.dispatchEvent(new Event('fullscreenchange')); } });
  },
  args: [
    ipcRenderer.sendSync('ecran-etat'),
    v => ipcRenderer.invoke('ecran-mets', v),
    f => { ipcRenderer.on('ecran-change', (e, v) => f(v)); }
  ]
});
