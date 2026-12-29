// Sauvegarde PC (pc/sauvegarde.js : fichiers ; shared/js/04-sauvegarde.js : lien avec le stockage du jeu). Sans navigateur ni Electron.
// 1. fichiers : écriture, fichier temporaire disparu, copie de secours, fichier coupé ou d'un autre format (copie de secours, sinon rien),
//    clés étrangères et lb-essai ignorées, une copie de secours saine jamais écrasée par un fichier abîmé.
// 2. page : fichier supprimé après création = partie neuve (copie de secours ignorée) ; fichier copié sur un PC neuf ; fichier abîmé = copie ; classement progression / réglages ; premier lancement (rien à lire : le stockage est écrit) ; le fichier fait foi ;
//    clé effacée dans le fichier = effacée dans le stockage ; fichier abîmé = stockage gardé ; hors PC, rien ne change.
// Usage : node tests/sauvegarde-pc.js (sortie attendue : errs [])
const fs = require('fs'), os = require('os'), path = require('path');
const S = require('../pc/sauvegarde');
const errs = [], check = (c, m) => { if (!c) errs.push(m); };
const dossier = () => fs.mkdtempSync(path.join(os.tmpdir(), 'lb-sauv-'));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const cles = (d, q) => S.lis(d, q).cles;

// ---- 1. fichiers
{
  const d = dossier();
  check(S.lis(d, 'prog').etat === 'absent' && !S.cree(d), 'dossier vide : absent, pas de marque');
  check(S.ecris(d, 'prog', { 'lb-ch1-end': '1', 'lb-essai': '1', 'autre': 'x', 'lb-ch1-n': 5, 'LB-X': 'x' }), 'écriture ok');
  check(eq(cles(d, 'prog'), { 'lb-ch1-end': '1' }), 'clés étrangères, non texte et lb-essai ignorées');
  check(!fs.existsSync(path.join(d, 'sauvegarde.json.tmp')), 'fichier temporaire disparu');
  S.ecris(d, 'prog', { 'lb-ch1-end': '1', 'lb-ch2-end': '1' });
  check(fs.existsSync(path.join(d, 'sauvegarde.json.bak')), 'copie de secours créée');
  check(JSON.parse(fs.readFileSync(path.join(d, 'sauvegarde.json'), 'utf8')).progression['lb-ch2-end'] === '1', 'fichier lisible (JSON)');
  fs.writeFileSync(path.join(d, 'sauvegarde.json'), '{"format":"lumenbell-save","version":1,"progres');   // coupé
  check(eq(cles(d, 'prog'), { 'lb-ch1-end': '1' }) && S.lis(d, 'prog').etat === 'bak', 'fichier coupé : la copie de secours');
  S.ecris(d, 'prog', { 'lb-ch3-end': '1' });   // le fichier abîmé ne doit pas écraser la copie saine
  check(eq(cles(d, 'prog'), { 'lb-ch3-end': '1' }), 'écriture après un fichier abîmé');
  check(eq(JSON.parse(fs.readFileSync(path.join(d, 'sauvegarde.json.bak'), 'utf8')).progression, { 'lb-ch1-end': '1' }), 'copie saine non écrasée par un fichier abîmé');
  fs.writeFileSync(path.join(d, 'sauvegarde.json'), 'pas du json'); fs.writeFileSync(path.join(d, 'sauvegarde.json.bak'), '[]');
  check(S.lis(d, 'prog').etat === 'abime' && cles(d, 'prog') === null, 'fichier et copie abîmés : abîmé');
  fs.writeFileSync(path.join(d, 'reglages.json'), JSON.stringify({ format: 'lumenbell-save', version: 1, progression: { 'lb-ch1-end': '1' } }));
  check(cles(d, 'reg') === null, 'autre format refusé');
  S.ecris(d, 'reg', { 'lb-genv': '40' });
  check(eq(cles(d, 'reg'), { 'lb-genv': '40' }) && eq(cles(d, 'prog'), null), 'deux fichiers distincts');
}

// ---- 2. page
function page(d, depart, pc = true) {
  const mem = new Map(Object.entries(depart || {}));
  const localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k), key: i => [...mem.keys()][i], get length() { return mem.size; } };
  const LB = {}; const win = pc ? { LB_PC: { saveLoad: () => S.charge(d), saveWrite: (p, r) => { if (p) S.ecris(d, 'prog', p); if (r) S.ecris(d, 'reg', r); } } } : {};
  new Function('LB', 'window', 'localStorage', 'addEventListener', 'document', fs.readFileSync(path.join(__dirname, '../shared/js/04-sauvegarde.js'), 'utf8'))(LB, win, localStorage, () => {}, { addEventListener() {}, hidden: false });
  return { LB, mem, localStorage };
}
{
  const c = page('/', {}, false).LB.save;
  check(!c.actif && !c.touche, 'hors PC : inactif');
  check(c.classe('lb-ch4-end') === 'prog' && c.classe('lb-hub-lit') === 'prog' && c.classe('lb-feats') === 'prog' && c.classe('lb-ch6-choix') === 'prog', 'progression');
  check(['lb-lang', 'lb-veilleur', 'lb-genv', 'lb-ecran', 'lb-touches', 'lb-ch1-sndv', 'lb-help', 'lb-lowmem'].every(k => c.classe(k) === 'reg'), 'réglages de la machine');
  check(c.classe('lb-essai') === null && c.classe('eb-end') === null && c.classe('x') === null, 'essai, anciennes clés, étrangères : aucun fichier');
}
{ // premier lancement : le stockage existant est écrit, rien n'est perdu
  const d = dossier(), p = page(d, { 'lb-ch1-end': '1', 'lb-genv': '30', 'lb-essai': '1', 'eb-intro': '1' });
  check(eq(cles(d, 'prog'), { 'lb-ch1-end': '1' }) && eq(cles(d, 'reg'), { 'lb-genv': '30' }), 'premier lancement : stockage écrit dans les fichiers');
  check(p.mem.get('lb-ch1-end') === '1' && p.mem.get('eb-intro') === '1', 'stockage intact');
}
{ // le fichier fait foi, sur un autre PC
  const d = dossier(); S.ecris(d, 'prog', { 'lb-ch1-end': '1', 'lb-ch2-end': '1' }); S.ecris(d, 'reg', { 'lb-genv': '70' });
  const p = page(d, { 'lb-ch1-end': '0', 'lb-ch9-best-x': '5', 'lb-genv': '10', 'eb-end': '1' });
  check(p.mem.get('lb-ch1-end') === '1' && p.mem.get('lb-ch2-end') === '1', 'clés du fichier appliquées');
  check(!p.mem.has('lb-ch9-best-x'), 'clé absente du fichier : retirée (réinitialisation)');
  check(p.mem.get('lb-genv') === '70' && p.mem.get('eb-end') === '1', 'réglages du fichier ; anciennes clés laissées pour la migration');
}
{ // seule la progression est copiée (Steam Cloud) : les réglages de la machine restent
  const d = dossier(); S.ecris(d, 'prog', { 'lb-ch1-end': '1' });
  const p = page(d, { 'lb-genv': '10' });
  check(p.mem.get('lb-ch1-end') === '1' && p.mem.get('lb-genv') === '10' && eq(cles(d, 'reg'), { 'lb-genv': '10' }), 'sans reglages.json : les réglages locaux gardés et écrits');
}
{ // fichier supprimé après avoir existé : partie neuve (succès, leçons, chapitres à zéro) ; réglages gardés ; ni copie ni stockage ne reviennent
  const d = dossier(); page(d, { 'lb-ch1-end': '1', 'lb-feats': '{"got":{"A":1}}', 'lb-cour-lecon': '1', 'lb-genv': '30' });
  check(S.cree(d) && fs.existsSync(path.join(d, 'sauvegarde.json')), 'fichier créé, marque posée');
  const p0 = page(d, {}); p0.localStorage.setItem('lb-ch2-end', '1'); p0.LB.save.touche(); p0.LB.save.vide();   // deuxième écriture : la copie de secours existe
  check(fs.existsSync(path.join(d, 'sauvegarde.json.bak')), 'copie de secours présente avant la suppression');
  fs.unlinkSync(path.join(d, 'sauvegarde.json'));   // le joueur supprime le fichier (la copie de secours reste à côté)
  const p = page(d, { 'lb-ch1-end': '1', 'lb-ch2-end': '1', 'lb-feats': '{"got":{"A":1}}', 'lb-cour-lecon': '1', 'lb-genv': '30', 'lb-lang': 'fr' });
  check(!p.mem.has('lb-ch1-end') && !p.mem.has('lb-ch2-end') && !p.mem.has('lb-feats') && !p.mem.has('lb-cour-lecon'), 'fichier supprimé : chapitres, succès et leçons à zéro');
  check(p.mem.get('lb-genv') === '30' && p.mem.get('lb-lang') === 'fr', 'réglages gardés');
  check(eq(cles(d, 'prog'), {}) && !fs.existsSync(path.join(d, 'sauvegarde.json.bak')), 'nouveau fichier vide, ancienne copie retirée');
  const q = page(d, {});   // une page suivante ne ressuscite rien
  check(![...q.mem.keys()].some(k => k.startsWith('lb-ch')), 'rien ne revient à la page suivante');
}
{ // fichier supprimé et copie de secours seule : la copie est ignorée
  const d = dossier(); S.ecris(d, 'prog', { 'lb-ch1-end': '1' }); S.ecris(d, 'prog', { 'lb-ch1-end': '1', 'lb-ch2-end': '1' });
  fs.unlinkSync(path.join(d, 'sauvegarde.json'));
  const p = page(d, { 'lb-ch1-end': '1' });
  check(!p.mem.has('lb-ch1-end') && !p.mem.has('lb-ch2-end'), 'copie de secours ignorée quand le fichier est supprimé');
}
{ // fichier copié sur un PC neuf (pas de marque, stockage vide) : appliqué ; puis supprimé là aussi : partie neuve
  const a = dossier(), b = dossier(); S.ecris(a, 'prog', { 'lb-ch1-end': '1', 'lb-feats': 'x' });
  fs.copyFileSync(path.join(a, 'sauvegarde.json'), path.join(b, 'sauvegarde.json'));
  check(!S.cree(b), 'PC neuf : pas de marque');
  const p = page(b, {});
  check(p.mem.get('lb-ch1-end') === '1' && p.mem.get('lb-feats') === 'x' && S.cree(b), 'fichier copié : progression reprise, marque posée');
  fs.unlinkSync(path.join(b, 'sauvegarde.json'));
  const q = page(b, { 'lb-ch1-end': '1' });
  check(!q.mem.has('lb-ch1-end'), 'puis supprimé sur ce PC : partie neuve');
}
{ // fichier abîmé, copie saine : la copie fait foi et le fichier est réparé
  const d = dossier(); S.ecris(d, 'prog', { 'lb-ch1-end': '1' }); S.ecris(d, 'prog', { 'lb-ch1-end': '1', 'lb-ch2-end': '1' });
  fs.writeFileSync(path.join(d, 'sauvegarde.json'), '{"format":"lumen');
  const p = page(d, { 'lb-ch1-end': '1', 'lb-ch2-end': '1', 'lb-ch5-end': '1' });
  check(p.mem.get('lb-ch1-end') === '1' && !p.mem.has('lb-ch5-end'), 'fichier abîmé : la copie de secours fait foi');
  check(S.lis(d, 'prog').etat === 'ok', 'fichier réparé');
}
{ // fichier et copie abîmés : le stockage est gardé, puis réécrit
  const d = dossier(); fs.writeFileSync(path.join(d, 'sauvegarde.json'), '{'); 
  const p = page(d, { 'lb-ch3-end': '1' });
  check(p.mem.get('lb-ch3-end') === '1' && eq(cles(d, 'prog'), { 'lb-ch3-end': '1' }), 'fichier abîmé : stockage gardé et réécrit');
}
{ // écriture du jeu, puis effacement : suivis dans le fichier
  const d = dossier(), p = page(d, {});
  p.localStorage.setItem('lb-ch1-end', '1'); p.LB.save.touche(); p.LB.save.vide();
  check(eq(cles(d, 'prog'), { 'lb-ch1-end': '1' }), 'écriture suivie');
  p.localStorage.removeItem('lb-ch1-end'); p.localStorage.setItem('lb-ch1-phases', '{}'); p.LB.save.touche(); p.LB.save.vide();
  check(eq(cles(d, 'prog'), { 'lb-ch1-phases': '{}' }), 'effacement suivi');
}
console.log('errs', JSON.stringify(errs));
process.exit(errs.length ? 1 : 0);
