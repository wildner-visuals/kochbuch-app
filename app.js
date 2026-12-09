'use strict';
/* Kochbuch: Rezepte nach Gerät, Screenshot-Import, Notizen, Fotos. Daten lokal (localStorage) und per cloud.js in der Cloud. */

const KEY = 'kochbuch-v1';
const STANDARD_GERAETE = [['airfryer', 'Airfryer'], ['pfanne', 'Pfanne'], ['topf', 'Topf'], ['backofen', 'Backofen'],
  ['milch', 'Milchmaschine'], ['duerr', 'Dörrautomat'], ['mixer', 'Mixer']];

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const jetzt = () => new Date().toISOString();
const datum = iso => iso ? new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }) : '';
const multi = (n, ein, mehr) => n + ' ' + (n === 1 ? ein : mehr);
function autorName() {
  const e = (window.Cloud && Cloud.user()) || '';
  const n = e.split('@')[0];
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : 'Unbekannt';
}

function leer() {
  return {
    geraete: STANDARD_GERAETE.map(([id, name]) => ({ id: 'g-' + id, name })),
    rezepte: [], importe: [], einstellungen: { schrift: 'hand' }
  };
}
function laden() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && Array.isArray(d.rezepte) && Array.isArray(d.geraete)) {
      d.importe = d.importe || [];
      d.einstellungen = d.einstellungen || { schrift: 'hand' };
      return d;
    }
  } catch (e) { /* kaputt oder leer: neu anlegen */ }
  return leer();
}
let S = laden();

function speichern() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Speicher ist voll. Bitte Fotos oder Screenshots entfernen.'); return; }
  if (window.Cloud) Cloud.queuePush();
}

let toastT;
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800);
}

/* Bild verkleinern und als JPEG-Text speichern (spart Platz im Gratis-Speicher). */
function komprimieren(file, maxSeite, qualitaet) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const f = Math.min(1, maxSeite / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * f); c.height = Math.round(img.naturalHeight * f);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', qualitaet));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Bild nicht lesbar')); };
    img.src = url;
  });
}

/* ---------- Navigation ---------- */
let tab = 'geraete';
let view = null;          /* null = Reiter-Ansicht, sonst {name, id, geraet, importId} */
let stapel = [];          /* Verlauf für Zurück */
let suche = '';

const geraet = id => S.geraete.find(g => g.id === id);
const rezept = id => S.rezepte.find(r => r.id === id);
const nachTitel = (a, b) => a.titel.localeCompare(b.titel, 'de');

function gehe(v) { if (view) stapel.push(view); view = v; window.scrollTo(0, 0); render(); }
function zurueck() { view = stapel.pop() || null; window.scrollTo(0, 0); render(); }

function render() {
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const { titel, html } = view ? ansicht(view) : tabAnsicht();
  document.getElementById('title').textContent = titel;
  document.getElementById('subtitle').textContent = '';
  document.getElementById('view').innerHTML = html;
}

function tabAnsicht() {
  if (tab === 'geraete') return { titel: 'Geräte', html: geraeteListe() };
  if (tab === 'rezepte') return { titel: 'Rezepte', html: rezepteListe() };
  if (tab === 'ideen') return { titel: 'Ideen', html: ideenListe() };
  if (tab === 'einfuegen') return { titel: 'Einfügen', html: importListe() };
  return { titel: 'Mehr', html: mehrSeite() };
}
function ansicht(v) {
  if (v.name === 'geraet') return geraetAnsicht(v.id);
  if (v.name === 'rezept') return rezeptAnsicht(v.id);
  if (v.name === 'ideen-geraet') return ideenGeraetAnsicht(v.id);
  return editAnsicht(v);
}

/* ---------- Bausteine ---------- */
function rezeptZeilen(liste) {
  return `<ul class="liste">${liste.map(r => `<li><button data-act="rezept" data-id="${r.id}">
    <span class="rtitel">${esc(r.titel)}</span>
    <span class="rsub">${r.geraete.map(id => geraet(id)).filter(Boolean).map(g => esc(g.name)).join(' · ')}</span>
  </button></li>`).join('')}</ul>`;
}

/* ---------- Geräte ---------- */
function geraeteListe() {
  const karten = S.geraete.map(g => {
    const n = S.rezepte.filter(r => r.geraete.includes(g.id)).length;
    return `<button class="gkarte" data-act="geraet" data-id="${g.id}">
      <span class="gname">${esc(g.name)}</span><span class="gzahl">${multi(n, 'Rezept', 'Rezepte')}</span></button>`;
  }).join('');
  return `<div class="raster">${karten}<button class="gkarte neu" data-act="geraet-neu">+ Gerät</button></div>
    <p class="hinweis">Tippe ein Gerät an, um seine Rezepte zu sehen. Ein Rezept kann auch mehreren Geräten gehören (z. B. Mixer und Topf).</p>`;
}

function geraetAnsicht(id) {
  const g = geraet(id);
  if (!g) { view = null; return tabAnsicht(); }
  const liste = S.rezepte.filter(r => r.geraete.includes(id)).sort(nachTitel);
  return { titel: g.name, html: `
    <div class="topbar"><button class="zur" data-act="zurueck">‹ Zurück</button>
      <div class="knopfreihe"><button class="ghost klein" data-act="geraet-umbenennen" data-id="${id}">Umbenennen</button>
      <button class="ghost klein gefahr" data-act="geraet-loeschen" data-id="${id}">Löschen</button></div></div>
    ${liste.length ? rezeptZeilen(liste) : `<p class="hinweis">Noch keine Rezepte für ${esc(g.name)}.</p>`}
    <button class="primary" data-act="rezept-neu" data-geraet="${id}">+ Rezept für ${esc(g.name)}</button>` };
}

/* ---------- Alle Rezepte ---------- */
function rezeptInhalt() {
  const q = suche.trim().toLowerCase();
  const liste = S.rezepte.filter(r => !q || r.titel.toLowerCase().includes(q) || (r.zutaten || '').toLowerCase().includes(q)).sort(nachTitel);
  return liste.length ? rezeptZeilen(liste) : `<p class="hinweis">${S.rezepte.length ? 'Nichts gefunden.' : 'Noch keine Rezepte.'}</p>`;
}
function rezepteListe() {
  return `<input class="suche" type="search" placeholder="Rezept oder Zutat suchen" value="${esc(suche)}" data-input="suche">
    <div id="rlist">${rezeptInhalt()}</div>
    <button class="primary" data-act="rezept-neu">+ Neues Rezept</button>`;
}

/* ---------- Ideen (100 pro Gerät) ---------- */
function ideenListe() {
  const karten = S.geraete.map(g => {
    const n = (IDEEN[g.id] || []).length;
    return `<button class="gkarte" data-act="ideen-geraet" data-id="${g.id}">
      <span class="gname">${esc(g.name)}</span><span class="gzahl">${n ? multi(n, 'Idee', 'Ideen') : 'Noch keine Ideen'}</span></button>`;
  }).join('');
  const offen = S.geraete.filter(g => !IDEEN[g.id]).map(g => g.name);
  const hinweis = offen.length ? `<p class="hinweis"><strong>Offen:</strong> Für ${esc(offen.join(', '))} fehlen noch Ideen. Bei der nächsten Support-Abfrage mit Claude nachreichen.</p>` : '';
  return `${hinweis}<div class="raster">${karten}</div>
    <p class="hinweis">Gerät wählen, dann gibt es Rezeptideen dafür. Ein Tipp auf eine Idee legt ein neues Rezept mit diesem Gerät an.</p>`;
}

function ideenGeraetAnsicht(id) {
  const g = geraet(id);
  if (!g) { view = null; return tabAnsicht(); }
  const liste = IDEEN[id] || [];
  const zeilen = liste.map(t => `<li><button data-act="idee-rezept" data-id="${id}" data-titel="${esc(t)}">
    <span class="rtitel">${esc(t)}</span></button></li>`).join('');
  return { titel: 'Ideen: ' + g.name, html: `
    <div class="topbar"><button class="zur" data-act="zurueck">‹ Zurück</button></div>
    ${liste.length ? `<ul class="liste">${zeilen}</ul>` : `<p class="hinweis">Für ${esc(g.name)} gibt es noch keine Ideen.</p>`}` };
}

/* ---------- Rezept ansehen ---------- */
function rezeptAnsicht(id) {
  const r = rezept(id);
  if (!r) { view = null; return tabAnsicht(); }
  const hand = S.einstellungen.schrift === 'hand' ? ' hand' : '';
  const chips = r.geraete.map(geraet).filter(Boolean).map(g => `<span class="chip">${esc(g.name)}</span>`).join('') || '<span class="hinweis">Kein Gerät</span>';
  const meta = [r.zeit ? '⏱ ' + esc(r.zeit) : '', r.portionen ? 'Für ' + esc(r.portionen) : ''].filter(Boolean).join(' · ');
  const fotos = r.fotos.map(f => `<figure><img src="${f.data}" alt="Foto vom Gericht">
    <figcaption>${esc(f.von)}, ${datum(f.at)} <button class="x" data-act="foto-loeschen" data-id="${r.id}" data-fid="${f.id}" aria-label="Foto löschen">×</button></figcaption></figure>`).join('');
  const notizen = r.notizen.map(n => `<div class="notiz${hand}">
    <p>${esc(n.text).replace(/\n/g, '<br>')}</p>
    <small>${esc(n.von)}, ${datum(n.at)} <button class="x" data-act="notiz-loeschen" data-id="${r.id}" data-nid="${n.id}" aria-label="Notiz löschen">×</button></small></div>`).join('');
  return { titel: r.titel, html: `
    <div class="topbar"><button class="zur" data-act="zurueck">‹ Zurück</button>
      <div class="knopfreihe"><button class="ghost klein" data-act="rezept-bearbeiten" data-id="${r.id}">Bearbeiten</button></div></div>
    <h2 class="rkopf${hand}">${esc(r.titel)}</h2>
    <div class="chips">${chips}</div>
    ${meta ? `<p class="meta">${meta}</p>` : ''}
    <section class="card"><h3>Zutaten</h3><div class="text${hand}">${esc(r.zutaten).replace(/\n/g, '<br>') || '–'}</div></section>
    <section class="card"><h3>Zubereitung</h3><div class="text${hand}">${esc(r.schritte).replace(/\n/g, '<br>') || '–'}</div></section>
    <section class="card"><h3>Fotos vom Gericht</h3>${fotos ? `<div class="fotos">${fotos}</div>` : ''}
      <button class="ghost" data-act="foto-hinzu" data-id="${r.id}">+ Foto hinzufügen</button></section>
    <section class="card"><h3>Notizen</h3>${notizen}
      <textarea id="neue-notiz" class="${hand.trim()}" rows="2" placeholder="Eigene Notiz zum Rezept …"></textarea>
      <button class="primary" data-act="notiz-speichern" data-id="${r.id}">Notiz hinzufügen</button></section>
    <div class="knopfreihe"><button class="ghost gefahr" data-act="rezept-loeschen" data-id="${r.id}">Rezept löschen</button></div>
    <input type="file" id="foto-datei" accept="image/*" capture="environment" hidden>` };
}

/* ---------- Rezept anlegen / bearbeiten / Screenshot übertragen ---------- */
function editAnsicht(v) {
  const r = v.id ? rezept(v.id) : null;
  const im = v.importId ? S.importe.find(i => i.id === v.importId) : null;
  const werte = r || { titel: v.titel || '', zeit: '', portionen: '', zutaten: '', schritte: '', geraete: v.geraet ? [v.geraet] : [] };
  const hand = S.einstellungen.schrift === 'hand' ? ' hand' : '';
  const chips = S.geraete.map(g => {
    const an = werte.geraete.includes(g.id);
    return `<button type="button" class="chip wahl${an ? ' an' : ''}" data-act="chip" data-gid="${g.id}" aria-pressed="${an}">${esc(g.name)}</button>`;
  }).join('');
  const bilder = im ? `<div class="scrollbilder">${im.bilder.map(b => `<img src="${b}" alt="Screenshot">`).join('')}</div>` : '';
  const titel = r ? 'Bearbeiten' : im ? 'Übertragen' : 'Neues Rezept';
  return { titel, html: `
    ${bilder}
    <form id="rform" class="card" data-rid="${v.id || ''}" data-import="${v.importId || ''}">
      <label>Titel<input name="titel" required value="${esc(werte.titel)}"></label>
      <p class="label">Geräte</p>
      <div class="chips" id="chipwahl">${chips}</div>
      <div class="zeile">
        <label>Zeit<input name="zeit" placeholder="z. B. 25 Min." value="${esc(werte.zeit)}"></label>
        <label>Portionen<input name="portionen" value="${esc(werte.portionen)}"></label>
      </div>
      <label>Zutaten<textarea name="zutaten" rows="6" class="${hand.trim()}">${esc(werte.zutaten)}</textarea></label>
      <label>Zubereitung<textarea name="schritte" rows="8" class="${hand.trim()}">${esc(werte.schritte)}</textarea></label>
      <div class="knopfreihe">
        <button class="primary" type="submit">${im ? 'Stimmt – Rezept speichern' : 'Speichern'}</button>
        <button class="ghost" type="button" data-act="zurueck">Abbrechen</button>
      </div>
      ${im ? '<p class="hinweis">Nach dem Speichern werden die Screenshots aus der App gelöscht.</p>' : ''}
    </form>` };
}

function formSenden(f) {
  const d = new FormData(f);
  const titel = String(d.get('titel') || '').trim();
  if (!titel) { toast('Bitte einen Titel eingeben.'); return; }
  const felder = {
    titel,
    zeit: String(d.get('zeit') || '').trim(),
    portionen: String(d.get('portionen') || '').trim(),
    zutaten: String(d.get('zutaten') || ''),
    schritte: String(d.get('schritte') || ''),
    geraete: [...f.querySelectorAll('.chip.wahl.an')].map(c => c.dataset.gid)
  };
  let id = f.dataset.rid;
  if (id && rezept(id)) {
    Object.assign(rezept(id), felder, { geaendert: jetzt() });
  } else {
    id = uid();
    S.rezepte.push({ id, ...felder, notizen: [], fotos: [], angelegt: jetzt(), von: autorName() });
  }
  const iid = f.dataset.import;
  if (iid) S.importe = S.importe.filter(i => i.id !== iid);
  speichern();
  toast(iid ? 'Gespeichert. Screenshots gelöscht.' : 'Gespeichert.');
  stapel = [];
  view = { name: 'rezept', id };
  window.scrollTo(0, 0);
  render();
}

/* ---------- Einfügen (Screenshots) ---------- */
function importListe() {
  const karten = S.importe.map(im => `<div class="card import">
    <div class="thumbs">${im.bilder.map(b => `<img src="${b}" alt="Screenshot">`).join('')}</div>
    <p class="hinweis">${multi(im.bilder.length, 'Bild', 'Bilder')} · ${datum(im.at)}</p>
    <div class="knopfreihe">
      <button class="primary" data-act="import-uebertragen" data-id="${im.id}">Übertragen</button>
      <button class="ghost gefahr" data-act="import-verwerfen" data-id="${im.id}">Verwerfen</button>
    </div></div>`).join('');
  return `<button class="primary" data-act="import-neu">Screenshots einfügen</button>
    <p class="hinweis">Screenshots vom Handy einfügen und in Ruhe übertragen. Nach dem Speichern des Rezepts werden die Screenshots aus der App gelöscht.</p>
    ${karten || '<p class="hinweis">Gerade nichts zum Übertragen.</p>'}
    <input type="file" id="import-datei" accept="image/*" multiple hidden>`;
}

/* ---------- Mehr ---------- */
function mehrSeite() {
  const kb = Math.round(new Blob([localStorage.getItem(KEY) || '']).size / 1024);
  const schrift = S.einstellungen.schrift;
  return `
    <div class="card"><h3>Konto</h3><p>Angemeldet als ${esc(autorName())}</p>
      <button class="ghost" data-act="abmelden">Abmelden</button></div>
    <div class="card"><h3>Schrift</h3><p class="hinweis">Rezepte und Notizen in Handschrift oder normal anzeigen.</p>
      <div class="knopfreihe">
        <button class="${schrift === 'hand' ? 'primary' : 'ghost'}" data-act="schrift" data-wert="hand">Handschrift</button>
        <button class="${schrift === 'normal' ? 'primary' : 'ghost'}" data-act="schrift" data-wert="normal">Normal</button>
      </div></div>
    <div class="card"><h3>Geräte</h3><p class="hinweis">Neue Geräte legst du an, bestehende änderst du im Gerät selbst (Umbenennen, Löschen).</p>
      <button class="ghost" data-act="geraet-neu">+ Gerät anlegen</button></div>
    <div class="card"><h3>Backup</h3><p class="hinweis">Speicher belegt ca. ${kb} KB von rund 5000 KB.</p>
      <div class="knopfreihe">
        <button class="ghost" data-act="export">Exportieren</button>
        <button class="ghost" data-act="import-json">Importieren</button>
      </div></div>
    <input type="file" id="json-datei" accept="application/json,.json" hidden>`;
}

/* ---------- Ereignisse ---------- */
document.addEventListener('click', e => {
  const tabBtn = e.target.closest('.tabbar button');
  if (tabBtn) { tab = tabBtn.dataset.tab; view = null; stapel = []; window.scrollTo(0, 0); render(); return; }
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act, id = t.dataset.id;
  switch (a) {
    case 'geraet': gehe({ name: 'geraet', id }); break;
    case 'rezept': gehe({ name: 'rezept', id }); break;
    case 'zurueck': zurueck(); break;
    case 'rezept-neu': gehe({ name: 'edit', geraet: t.dataset.geraet || null }); break;
    case 'rezept-bearbeiten': gehe({ name: 'edit', id }); break;
    case 'ideen-geraet': gehe({ name: 'ideen-geraet', id }); break;
    case 'idee-rezept': gehe({ name: 'edit', geraet: id, titel: t.dataset.titel }); break;
    case 'chip': {
      t.classList.toggle('an');
      t.setAttribute('aria-pressed', t.classList.contains('an'));
      break;
    }
    case 'geraet-neu': {
      const name = (prompt('Name des Geräts (z. B. Reiskocher)') || '').trim();
      if (!name) break;
      S.geraete.push({ id: uid(), name }); speichern(); render(); break;
    }
    case 'geraet-umbenennen': {
      const g = geraet(id); if (!g) break;
      const name = (prompt('Neuer Name', g.name) || '').trim();
      if (!name) break;
      g.name = name; speichern(); render(); break;
    }
    case 'geraet-loeschen': {
      const g = geraet(id); if (!g) break;
      if (!confirm(`Gerät „${g.name}“ löschen? Die Rezepte bleiben erhalten, nur die Zuordnung fällt weg.`)) break;
      S.geraete = S.geraete.filter(x => x.id !== id);
      S.rezepte.forEach(r => { r.geraete = r.geraete.filter(x => x !== id); });
      speichern(); view = null; stapel = []; render(); break;
    }
    case 'rezept-loeschen': {
      const r = rezept(id); if (!r) break;
      if (!confirm(`„${r.titel}“ wirklich löschen? Das lässt sich nicht rückgängig machen.`)) break;
      S.rezepte = S.rezepte.filter(x => x.id !== id);
      speichern(); view = null; stapel = []; render(); break;
    }
    case 'foto-hinzu': {
      const inp = document.getElementById('foto-datei');
      if (inp) { inp.dataset.rid = id; inp.click(); }
      break;
    }
    case 'foto-loeschen': {
      const r = rezept(id); if (!r) break;
      if (!confirm('Foto löschen?')) break;
      r.fotos = r.fotos.filter(f => f.id !== t.dataset.fid);
      speichern(); render(); break;
    }
    case 'notiz-speichern': {
      const r = rezept(id); const txt = (document.getElementById('neue-notiz').value || '').trim();
      if (!r || !txt) break;
      r.notizen.push({ id: uid(), text: txt, von: autorName(), at: jetzt() });
      speichern(); render(); break;
    }
    case 'notiz-loeschen': {
      const r = rezept(id); if (!r) break;
      if (!confirm('Notiz löschen?')) break;
      r.notizen = r.notizen.filter(n => n.id !== t.dataset.nid);
      speichern(); render(); break;
    }
    case 'import-neu': document.getElementById('import-datei').click(); break;
    case 'import-uebertragen': gehe({ name: 'edit', importId: id }); break;
    case 'import-verwerfen': {
      if (!confirm('Die Screenshots wirklich verwerfen?')) break;
      S.importe = S.importe.filter(i => i.id !== id);
      speichern(); render(); break;
    }
    case 'schrift': S.einstellungen.schrift = t.dataset.wert; speichern(); render(); break;
    case 'export': exportieren(); break;
    case 'import-json': document.getElementById('json-datei').click(); break;
    case 'abmelden': if (window.Cloud) Cloud.logout(); break;
  }
});

document.addEventListener('input', e => {
  if (e.target.dataset && e.target.dataset.input === 'suche') {
    suche = e.target.value;
    document.getElementById('rlist').innerHTML = rezeptInhalt();
  }
});

document.addEventListener('submit', e => {
  if (e.target.id === 'rform') { e.preventDefault(); formSenden(e.target); }
});

document.addEventListener('change', async e => {
  const el = e.target;
  if (el.id === 'import-datei') {
    const files = [...el.files]; el.value = '';
    if (!files.length) return;
    try {
      const bilder = [];
      for (const f of files) bilder.push(await komprimieren(f, 1000, 0.6));
      S.importe.unshift({ id: uid(), at: jetzt(), bilder });
      speichern(); render(); toast('Screenshots eingefügt.');
    } catch (err) { toast('Ein Bild konnte nicht gelesen werden.'); }
  }
  if (el.id === 'foto-datei') {
    const rid = el.dataset.rid; const f = el.files[0]; el.value = '';
    const r = rezept(rid);
    if (!f || !r) return;
    try {
      const data = await komprimieren(f, 720, 0.6);
      r.fotos.push({ id: uid(), data, at: jetzt(), von: autorName() });
      speichern(); render(); toast('Foto gespeichert.');
    } catch (err) { toast('Das Foto konnte nicht gelesen werden.'); }
  }
  if (el.id === 'json-datei') {
    const f = el.files[0]; el.value = '';
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d || !Array.isArray(d.rezepte) || !Array.isArray(d.geraete)) throw new Error('falsch');
      if (!confirm('Die aktuellen Daten durch das Backup ersetzen?')) return;
      S = d; S.importe = S.importe || []; S.einstellungen = S.einstellungen || { schrift: 'hand' };
      speichern(); view = null; stapel = []; render(); toast('Backup eingespielt.');
    } catch (err) { toast('Diese Datei ist kein Kochbuch-Backup.'); }
  }
});

function exportieren() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kochbuch-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
}

render();
