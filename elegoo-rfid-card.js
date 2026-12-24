/* Elegoo RFID – Tag-Generator für Canvas / Centauri Carbon 2 (v1.0) */
(() => {
if (customElements.get('elegoo-rfid-card')) return;
// Material: [Code Seite 18, Familie Seite 19, [Varianten: Nr, Name, min °C, max °C, * = am CC2 evtl. nicht angezeigt]]
const M = {
  PLA: ['00807665', 0, [[0,'PLA',190,230],[1,'PLA+',190,230],[2,'PLA Pro',190,230],[3,'PLA Silk',190,230],[4,'PLA-CF',210,240],[5,'PLA Carbon *',210,240],[6,'PLA Matte',190,230],[7,'PLA Fluo',190,230],[8,'PLA Wood',190,230],[9,'PLA Basic',190,230],[10,'RAPID PLA+',190,230],[11,'PLA Marble',190,230],[12,'PLA Galaxy',190,230],[13,'PLA Red Copper',190,230],[14,'PLA Sparkle *',190,230]]],
  PETG: ['80698471', 1, [[0,'PETG',230,260],[1,'PETG-CF',240,270],[2,'PETG-GF',240,270],[3,'PETG Pro *',230,260],[4,'PETG Translucent',230,260],[5,'RAPID PETG',230,260]]],
  ABS: ['00656683', 2, [[0,'ABS',240,280],[1,'ABS-GF *',240,280]]],
  ASA: ['00658365', 8, [[0,'ASA',240,280]]],
  TPU: ['00848085', 3, [[0,'TPU',220,240],[1,'TPU 95A',220,240],[2,'RAPID TPU 95A',220,240]]],
  PA: ['00008065', 4, [[0,'PA',260,290],[1,'PA-CF *',260,290],[3,'PAHT-CF',280,320],[4,'PA6 *',260,290],[5,'PA6-CF *',260,290],[6,'PA12 *',260,290],[7,'PA12-CF *',260,290]]],
  PC: ['00008067', 6, [[0,'PC',260,290],[1,'PCTG *',260,290],[2,'PC-FR',260,290]]],
  CPE: ['00678069', 5, [[0,'CPE',240,270]]],
  PVA: ['00808665', 7, [[0,'PVA',190,220]]],
  BVOH: ['42564F48', 9, [[0,'BVOH',190,220]]],
  EVA: ['00455641', 10, [[0,'EVA',190,220]]],
  HIPS: ['48495053', 11, [[0,'HIPS',230,250]]],
  PP: ['00005050', 12, [[0,'PP',220,250],[1,'PP-CF *',220,250],[2,'PP-GF *',220,250]]],
  PPA: ['00505041', 13, [[0,'PPA',280,310],[1,'PPA-CF *',280,310],[2,'PPA-GF *',280,310]]],
  PPS: ['00505053', 14, [[0,'PPS',300,330],[2,'PPS-CF *',300,330]]],
};
const COLORS = [['Schwarz','#000000'],['Weiß','#FFFFFF'],['Rot','#FF3700'],['Orange','#FF8C00'],['Gelb','#FFC800'],['Grün','#33D700'],['Cyan','#44F1FF'],['Blau','#0080FF'],['Lila','#735DF9']];
const KEY = 'elegoo-rfid-card';
const h = (n, len) => n.toString(16).toUpperCase().padStart(len, '0');

// Liefert [[Seite, 8 Hex-Zeichen, Beschreibung], ...] oder wirft bei ungültiger Eingabe.
function build(s) {
  const m = M[s.mat], v = m[2].find((x) => x[0] === s.sub);
  const int = (val, lo, hi, name) => {
    const n = Number(val);
    if (val === '' || !Number.isInteger(n) || n < lo || n > hi) throw new Error(`${name}: ganze Zahl von ${lo} bis ${hi} eingeben.`);
    return n;
  };
  if (!/^#[0-9a-f]{6}$/i.test(s.color)) throw new Error('Farbe: Hex-Wert im Format #RRGGBB eingeben.');
  const min = int(s.min, 150, 400, 'Düse min'), max = int(s.max, 150, 400, 'Düse max');
  if (min > max) throw new Error('Düse min liegt über Düse max.');
  const g = int(s.weight, 1, 10000, 'Gewicht');
  return [
    [16, '36EEEEEE', 'Header + Hersteller'],
    [17, 'EE000000', 'Hersteller + Filamentcode'],
    [18, m[0], `Material ${s.mat}`],
    [19, h(m[1], 2) + h(s.sub, 2) + '0000', `Variante ${v[1].replace(' *', '')}`],
    [20, s.color.slice(1).toUpperCase() + 'FF', `Farbe ${s.color.toUpperCase()}`],
    [21, h(min, 4) + h(max, 4), `Düse ${min}–${max} °C`],
    [22, '00000000', 'ungenutzt'],
    [23, h(s.dia, 4) + h(g, 4), `${(s.dia / 100).toFixed(2).replace('.', ',')} mm / ${g} g`],
    [24, '0036C800', 'fester Wert wie Originalspule'],
  ];
}

const CSS = `
:host{display:block}
ha-card,.card{display:block;background:#1d2026;border:1px solid #2e333c;border-radius:14px;box-shadow:none;color:#e6e3dd;padding:16px;font-family:'JetBrains Mono','Roboto Mono',ui-monospace,monospace;font-size:14px}
.wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}
label,.lab{display:block;font-size:12px;color:#a3aab5;margin-bottom:5px}
select,input:not([type=color]){box-sizing:border-box;width:100%;height:44px;padding:0 10px;background:#121418;border:1px solid #3a3f48;border-radius:8px;color:#e6e3dd;font:inherit;font-size:16px}
input[type=color]{width:100%;height:44px;padding:3px;box-sizing:border-box;background:#121418;border:1px solid #3a3f48;border-radius:8px;cursor:pointer}
:focus-visible{outline:2px solid #ff6b1a;outline-offset:2px}
.sw{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.sw button{width:40px;height:40px;border-radius:50%;border:2px solid #4a505a;cursor:pointer;padding:0}
.sw button[aria-pressed=true]{outline:2px solid #ff6b1a;outline-offset:2px}
.hint{font-size:12px;line-height:1.5;color:#a3aab5;margin:0}
textarea{box-sizing:border-box;width:100%;height:148px;resize:vertical;background:#0e1013;border:1px solid #3a3f48;border-radius:8px;color:#e6e3dd;font:inherit;font-size:13px;line-height:1.5;padding:10px;word-break:break-all}
.copy{width:100%;height:48px;margin:10px 0 14px;background:#ff6b1a;color:#121418;border:0;border-radius:8px;font:inherit;font-weight:700;cursor:pointer}
.copy:disabled{opacity:.4;cursor:default}
.err{color:#ff7a7a;margin:0 0 10px;font-size:13px}.err:empty{display:none}
ol{margin:0 0 12px;padding-left:20px;line-height:1.6;font-size:13px;color:#cfd3da}
b{color:#e6e3dd}.warn{color:#f5c542}
table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}td{padding:5px 6px 5px 0;border-bottom:1px dotted #2e333c}td:last-child{color:#a3aab5}
summary{cursor:pointer;color:#cfd3da;font-size:13px;padding:6px 0}`;

class ElegooRfidCard extends HTMLElement {
  setConfig() {
    if (this.shadowRoot) return;
    this.s = { mat: 'PLA', sub: 0, color: '#000000', min: '190', max: '230', dia: 175, weight: '1000' };
    try {
      const o = JSON.parse(localStorage.getItem(KEY));
      if (o && M[o.mat] && M[o.mat][2].some((x) => x[0] === o.sub) && [175, 285, 300].includes(o.dia)) this.s = { ...this.s, ...o };
    } catch (e) { /* ohne Speicher weiter */ }
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap"><div>
<div class="row"><div><label for="mat">Material</label><select id="mat">${Object.keys(M).map((k) => `<option>${k}</option>`).join('')}</select></div>
<div><label for="sub">Variante</label><select id="sub"></select></div></div>
<div class="lab">Farbe</div><div class="sw">${COLORS.map(([n, c]) => `<button type="button" data-c="${c}" title="${n}" aria-label="${n}" style="background:${c}"></button>`).join('')}</div>
<div class="row"><div><label for="pick">Freie Farbe</label><input type="color" id="pick"></div><div><label for="hex">Hex-Wert</label><input id="hex" maxlength="7" spellcheck="false" autocomplete="off"></div></div>
<div class="row"><div><label for="min">Düse min (°C)</label><input id="min" type="number" inputmode="numeric"></div><div><label for="max">Düse max (°C)</label><input id="max" type="number" inputmode="numeric"></div></div>
<div class="row"><div><label for="weight">Gewicht (g)</label><input id="weight" type="number" inputmode="numeric" list="wl"><datalist id="wl"><option>250<option>500<option>750<option>1000</datalist></div>
<div><label for="dia">Durchmesser</label><select id="dia"><option value="175">1,75 mm</option><option value="285">2,85 mm</option><option value="300">3,00 mm</option></select></div></div>
<p class="hint">* Variante wird am CC2 evtl. nur als Grundmaterial angezeigt. Als Marke zeigt der Drucker immer ELEGOO.</p>
</div><div>
<label for="out">Code für NFC Tools</label><textarea id="out" readonly></textarea>
<p class="err" id="err" role="alert"></p><button type="button" class="copy" id="copy">Code kopieren</button>
<ol><li>App <b>NFC Tools</b> öffnen: <b>Andere → Erweiterte NFC-Befehle</b> (nicht „Schreiben“).</li><li>Code ins Datenfeld einfügen und ausführen.</li><li>Leeren <b>NTAG213</b>-Sticker (215/216 geht auch) ans Handy halten, bis der Haken erscheint.</li></ol>
<p class="hint warn">Tag nicht sperren und kein Passwort setzen. Sperren ist endgültig.</p>
<details><summary>Speicherseiten anzeigen</summary><table><tbody id="tab"></tbody></table></details>
</div></div></ha-card>`;
    const $ = this.$ = (id) => root.getElementById(id);
    const temps = () => { const v = M[this.s.mat][2].find((x) => x[0] === this.s.sub); this.s.min = String(v[2]); this.s.max = String(v[3]); };
    $('mat').onchange = (e) => { this.s.mat = e.target.value; this.s.sub = 0; temps(); this.fill(); };
    $('sub').onchange = (e) => { this.s.sub = Number(e.target.value); temps(); this.fill(); };
    $('dia').onchange = (e) => { this.s.dia = Number(e.target.value); this.update(); };
    for (const k of ['min', 'max', 'weight']) $(k).oninput = (e) => { this.s[k] = e.target.value; this.update(); };
    $('pick').oninput = (e) => { this.s.color = $('hex').value = e.target.value.toUpperCase(); this.update(); };
    $('hex').oninput = (e) => { const t = e.target.value.trim(); this.s.color = t.startsWith('#') ? t : '#' + t; this.update(); };
    root.querySelectorAll('.sw button').forEach((b) => { b.onclick = () => { this.s.color = $('hex').value = b.dataset.c; this.update(); }; });
    $('copy').onclick = () => this.copy();
    this.fill();
  }
  set hass(_) { /* braucht keine Entitäten */ }
  fill() {
    const { $, s } = this;
    $('sub').innerHTML = M[s.mat][2].map((v) => `<option value="${v[0]}">${v[1]}</option>`).join('');
    for (const k of ['mat', 'sub', 'dia', 'min', 'max', 'weight']) $(k).value = s[k];
    $('hex').value = s.color;
    this.update();
  }
  update() {
    const { $, s } = this;
    let pages = [], err = '';
    try { pages = build(s); } catch (e) { err = e.message; }
    if (/^#[0-9a-f]{6}$/i.test(s.color)) $('pick').value = s.color.toLowerCase();
    this.shadowRoot.querySelectorAll('.sw button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === s.color.toUpperCase()));
    $('out').value = pages.map(([p, d]) => `A2:${h(p, 2)}:${d}`).join(',');
    $('err').textContent = err;
    $('copy').disabled = !!err;
    $('copy').textContent = 'Code kopieren';
    $('tab').innerHTML = pages.map(([p, d, t]) => `<tr><td>${p}</td><td>${d.match(/../g).join(' ')}</td><td>${t}</td></tr>`).join('');
    if (!err) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* egal */ }
  }
  async copy() {
    const { $ } = this;
    let ok = false;
    try { await navigator.clipboard.writeText($('out').value); ok = true; }
    catch (e) { $('out').focus(); $('out').select(); try { ok = document.execCommand('copy'); } catch (e2) { /* Text bleibt markiert */ } }
    $('copy').textContent = ok ? 'Kopiert' : 'Bitte markierten Text von Hand kopieren';
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }
}
customElements.define('elegoo-rfid-card', ElegooRfidCard);
(window.customCards = window.customCards || []).push({ type: 'elegoo-rfid-card', name: 'Elegoo RFID', description: 'Code für eigene Canvas-RFID-Tags' });
})();
