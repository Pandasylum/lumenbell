// Sauvegarde de la version PC : deux fichiers lisibles dans le dossier de l'application (%APPDATA%\LumenBell).
//   sauvegarde.json : la progression du joueur (à synchroniser : Steam Cloud plus tard). Copier ce seul fichier sur un autre PC suffit.
//   reglages.json   : les réglages propres à la machine (volume, écran, touches, langue, accessibilité). Jamais synchronisé.
// Écriture sans risque : fichier temporaire, vidé sur disque, puis renommage ; la version précédente (si elle est lisible) devient .bak.
// Lecture, quatre états : 'ok' (fichier lisible) ; 'bak' (fichier abîmé, copie de secours lisible) ; 'abime' (fichier ET copie illisibles : le jeu
// garde ce qu'il a déjà, jamais une progression effacée) ; 'absent' (pas de fichier : la copie de secours est ignorée, supprimer le fichier = partie neuve).
// Marque « déjà créé » (sauvegarde.cree, à côté, hors du fichier : elle ne voyage pas avec lui) : posée à la première écriture ou lecture réussie de la progression.
// Fichier absent SANS la marque = premier lancement de cette version (le jeu reprend l'ancienne progression) ; AVEC la marque = fichier supprimé, partie neuve.
// Module sans Electron : testé par tests/sauvegardes.js.
const fs = require('fs');
const path = require('path');

const FICHIERS = {
  prog: { nom: 'sauvegarde.json', format: 'lumenbell-save', champ: 'progression' },
  reg: { nom: 'reglages.json', format: 'lumenbell-reglages', champ: 'reglages' }
};
const VERSION = 1;
const CLE = /^lb-[a-z0-9-]{1,80}$/;
const MAX_VALEUR = 200000, MAX_TOTAL = 2000000;

// Garde les seules clés valides (lb-…, texte) : toute autre entrée est ignorée.
function nettoie(obj) {
  const sortie = {};
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return sortie;
  let total = 0;
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (!CLE.test(k) || k === 'lb-essai' || typeof v !== 'string' || v.length > MAX_VALEUR) continue;
    total += k.length + v.length; if (total > MAX_TOTAL) break;
    sortie[k] = v;
  }
  return sortie;
}
// Contenu d'un fichier : l'objet de clés, ou null si le fichier est absent, coupé ou d'un autre format.
function analyse(texte, f) {
  try {
    const j = JSON.parse(texte);
    if (!j || j.format !== f.format || !(j.version >= 1) || !j[f.champ] || typeof j[f.champ] !== 'object') return null;
    return nettoie(j[f.champ]);
  } catch (e) { return null; }
}
function lisFichier(chemin, f) { try { return analyse(fs.readFileSync(chemin, 'utf8'), f); } catch (e) { return null; } }
function lis(dossier, quoi) {
  const f = FICHIERS[quoi], p = path.join(dossier, f.nom);
  if (!fs.existsSync(p)) return { etat: 'absent', cles: null };
  const a = lisFichier(p, f); if (a) return { etat: 'ok', cles: a };
  const b = lisFichier(p + '.bak', f); return b ? { etat: 'bak', cles: b } : { etat: 'abime', cles: null };
}
const MARQUE = 'sauvegarde.cree';
const cree = dossier => fs.existsSync(path.join(dossier, MARQUE));
const marque = dossier => { try { fs.mkdirSync(dossier, { recursive: true }); fs.writeFileSync(path.join(dossier, MARQUE), '1'); } catch (e) {} };
// Tout ce que la page demande au chargement ; la progression lue (fichier ou copie) pose la marque : un fichier copié sur un PC neuf compte
function charge(dossier) {
  const prog = lis(dossier, 'prog'), reg = lis(dossier, 'reg'), deja = cree(dossier);
  if (prog.cles) marque(dossier);
  return { prog, reg, cree: deja };
}
function ecris(dossier, quoi, cles) {
  const f = FICHIERS[quoi], p = path.join(dossier, f.nom), tmp = p + '.tmp';
  const texte = JSON.stringify({ format: f.format, version: VERSION, ecrit: new Date().toISOString(), [f.champ]: nettoie(cles) }, null, 1);
  try {
    fs.mkdirSync(dossier, { recursive: true });
    const fd = fs.openSync(tmp, 'w');
    try { fs.writeSync(fd, texte); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    if (lisFichier(p, f)) { try { fs.copyFileSync(p, p + '.bak'); } catch (e) {} }   // la copie de secours n'est jamais un fichier abîmé
    else if (!fs.existsSync(p)) { try { fs.unlinkSync(p + '.bak'); } catch (e) {} }   // fichier supprimé : l'ancienne copie ne doit pas revenir
    fs.renameSync(tmp, p);
    if (quoi === 'prog') marque(dossier);
    return true;
  } catch (e) { try { fs.unlinkSync(tmp); } catch (x) {} return false; }
}
module.exports = { FICHIERS, nettoie, analyse, lis, ecris, charge, cree };
