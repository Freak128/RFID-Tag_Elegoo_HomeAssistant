/* Elegoo RFID – Tag-Generator für Canvas / Centauri Carbon 2 (v2.7) */
(() => {
if (customElements.get('elegoo-rfid-card')) return;
// Variantencode (Seite 19): [Material, Name, min °C, max °C, 1 = fehlt in der ELEGOO-Liste des Druckers]. Quelle: CC2-Firmware 02.01.01.07
const V = {"0":["PLA","PLA",190,230,0],"1":["PLA","PLA+",190,230,0],"2":["PLA","PLA Pro",190,230,0],"3":["PLA","PLA Silk",190,230,0],"4":["PLA","PLA-CF",210,240,0],"5":["PLA","PLA Carbon",190,230,1],"6":["PLA","PLA Matte",190,230,0],"7":["PLA","PLA Fluo",190,230,1],"8":["PLA","PLA Wood",190,230,0],"9":["PLA","PLA Basic",190,230,0],"10":["PLA","RAPID PLA+",190,230,0],"11":["PLA","PLA Marble",190,230,0],"12":["PLA","PLA Galaxy",190,230,0],"13":["PLA","PLA Red Copper",190,230,0],"14":["PLA","PLA Sparkle",190,230,1],"256":["PETG","PETG",230,260,0],"257":["PETG","PETG-CF",240,270,0],"258":["PETG","PETG-GF",240,270,0],"259":["PETG","PETG Pro",230,260,0],"260":["PETG","PETG Translucent",230,260,0],"261":["PETG","RAPID PETG",230,260,0],"512":["ABS","ABS",240,280,0],"513":["ABS","ABS-GF",240,280,1],"514":["ABS","ABS-CF",240,280,0],"768":["TPU","TPU",220,240,1],"769":["TPU","TPU 95A",220,240,0],"770":["TPU","RAPID TPU 95A",220,240,0],"1024":["PA","PA",260,290,1],"1025":["PA","PA-CF",260,300,0],"1026":["PA","PAHT-CF",280,320,0],"1027":["PA","PA6",260,290,1],"1028":["PA","PA6-CF",270,310,1],"1029":["PA","PA12",240,270,1],"1030":["PA","PA12-CF",260,290,1],"1280":["CPE","CPE",220,250,1],"1536":["PC","PC",260,290,0],"1537":["PC","PCTG",260,290,1],"1538":["PC","PC-FR",260,290,0],"1792":["PVA","PVA",180,210,1],"2048":["ASA","ASA",240,280,0],"2049":["ASA","ASA-CF",240,280,0],"2304":["BVOH","BVOH",190,210,1],"2560":["EVA","EVA",180,220,1],"2816":["HIPS","HIPS",220,250,1],"3072":["PP","PP",210,250,1],"3073":["PP","PP-CF",220,260,1],"3074":["PP","PP-GF",230,250,1],"3328":["PPA","PPA",290,310,1],"3329":["PPA","PPA-CF",300,320,1],"3330":["PPA","PPA-GF",290,310,1],"3584":["PPS","PPS",330,340,1],"3585":["PPS","PPS-CF",340,360,1],"3840":["PET","PET",230,250,0],"3841":["PET","PET-CF",230,250,0]};
// ELEGOO-Produktlinien: [Name, Variantencode, "Farbe=HEX[/HEX...]"], ~ = Farbwert ergänzt
const LINES = [
["PLA", 0, "Beige=F4E0B8;Blau=0E21AE;Blaugrau=596C82;Braun=9E6A4B;Bronze (gefüllt)=895837;Burgunderrot=98282F;Cyan=3AA2FF;Dunkelblau=2240AF;Dunkelbraun=531C04;Dunkelgrün=276235;Gelb=FBEC07;Grau=8F949B;Grün=96EEA3;Hellblau=0099E6;Himmelblau=32D0EC;Holz=B19870;Holz (gefüllt)=9D8058;Kakaobraun=665345;Klar=E4E7E5;Knallpink=FF5D8E;Kobaltblau=1341D2;Lila=603BA0;Meergrün=08B690;Neongrün=08E327;Orange=FD7C18;Rosa=F9B0BD;Rot=EA140E;Schwarz=000000;Silber=949597;Sonnenblumengelb=FBB404;Space-Grau=7E7E7E;Transluzent=F5F5F5;Türkisgrün=23C5C5;Weiß=FFFFFF"],
["PLA Basic", 9, "Anthrazit=35383B;Beige=F4E0B8;Blau=0E21AE;Braun=9E6A4B;Bronze=785700;Bronze (gefüllt)=895837;Burgunderrot=98282F;Cyan=3AA2FF;Dunkelblau=2240AF;Dunkelgrün=294432;Dunkelviolett=4D2D73;Gelb=FBEC07;Grau=8F949B;Graugrün=487966;Grün=96EEA3;Hellblau=0099E6;Hellgrau=BEBBC0;Hellgrün=C0FF90;Himmelblau=32D0EC;Holz=B19870;Holz (gefüllt)=9D8058;Kakaobraun=665345;Karminrot=BF1932;Klar=E4E7E5;Knallpink=FF5D8E;Kobaltblau=1341D2;Kupfer=B87333;Kupfer (gefüllt)=7E4A2E;Lila=603BA0;Magenta=DE5591;Meergrün=08B690;Mintgrün=A7ECC1;Nebelblau=4A7BAF;Neongrün=08E327;Olivgrün=6B8E23;Orange=FD7C18;Petrol=54AFB2;Rosa=F9B0BD;Rot=EA140E;Sandgold=E5B171;Schwarz=000000;Silber=949597;Smaragdgrün=02CC6C;Sonnenblumengelb=FBB404;Space-Grau=7E7E7E;Taupe=B5A79A;Transluzent=F5F5F5;Türkisgrün=23C5C5;Weiß=FFFFFF;Zartrosa=ECA7CF"],
["PLA+", 1, "Beige=F4E0B8;Braun=9E6A4B;Burgunderrot=800020;Dunkelblau=2240AF;Dunkelbraun=382412;Dunkelgrau=5D5D5D;Dunkelrot=B80000;Gelb=FBEC07;Gold=E7BC00;Grau=8F949B;Hellgrau=BAC8C9;Himmelblau=32D0EC;Holz=B19870;Kakaobraun=614940;Königsblau=3E0DF2;Kupfer=B86405;Lila=603BA0;Meergrün=08B690;Neongrün=08E327;Orange=FD7C18;Pastellgrün=8EEC8F;Rosa=F9B0BD;Rot=EA140E;Rotorange=F64E00;Schwarz=000000;Space-Grau=7E7E7E;Taupe=C3B39B;Transluzent=F5F5F5;Weiß=FFFFFF;Ziegelrot=C02E2F"],
["PLA Pro", 2, "~Beige=F4E0B8;Blau=2240AF;Burgunderrot=9C2129;Dunkelgrün=169513;Dunkelrot=990000;Frühlingsgrün=3DF26A;Gelb=FBEC07;Grau=8F949B;Grün=08E327;Hellblau=339BF7;Hellgrün=86C13E;~Knallpink=FF5D8E;Königsblau=1100FF;Lila=603BA0;~Reines Rot=C31C31;Schwarz=000000;Senfgelb=E1D447;Silber=9F9F9F;Violett=6200C4;Weinrot=660033;Weiß=FFFFFF"],
["Rapid PLA+", 10, "Azurblau=0280D9;Beige=F4E0B8;Blau=2240AF;Braun=9E6A4B;Burgunderrot=9E1B32;Dunkelbraun=603813;Gelb=FBEC07;Grau=8F949B;Grün=08E327;Hellblau=42A1FF;Königsblau=1E52FF;Kupfer=CC6A30;Nachtblau=0D002C;Orange=FD7C18;Pfirsich=FFD9A8;Rostbraun=935100;Rot=EA140E;Schwarz=000000;Silber=9F9F9F;Weiß=FFFFFF;Zartrosa=FDE1E6"],
["PLA Matte", 6, "Beige=F4E0B8;Braun=D1BDB0;Dunkelblau=060A41;Dunkelbraun=3F3128;Dunkelorange=ED944D;Eisblau=B3F3FD;~Erdbraun=7B5B3A;Gelb=FFFF00;Holz=D0A27F;Kirschblütenrosa=F9C2D5;Lavendel=9D85D1;Lila=603BA0;Marineblau=2D3F6F;Mintgrün=DBEBBA;Nachtblau=142538;Olivgrün=647C3C;Orange=F8C49C;Pastellgrün=98FF98;Petrolgrün=74CDC7;Rosa=FFC2F4;Rubinrot=BB2C2E;Schiefergrau=969799;Schwarz=090909;Sonnengelb=F7D863;Türkis=30C1DA;Weiß=F6F6F6;Zartgrün=ABE8B7"],
["PLA Silk", 3, "Bernstein=C56C07;Blau-Grün=0099E6/41A840;Blau-Grün-Orange=0353BA/3D9441/FA8423;Blau-Lila=0353BA/B645A9;Blau-Lila-Schwarz=0353BA/6C47B2/000000;Blau-Magenta=77398B;Blauviolett=6054CF;Bronze=A45B27;Dunkelgrün=00561B;Frühlingsgrün=00FFA2;Galaxy Blau=012D46/1F2D40/0F0F1B;Galaxy Lila=52017A/100428/020F4C/0A0D36;Gelb-Lila=E68080;Gold=FFD10E;Goldgelb=E1BB31;Grau=93969C;Grün=00C760;Grün-Lila-Kupfer=00FF00/800080/C6774A;Grün-Rot=3D9441/ED1536;Hellblau=7BC4EA;Himmelblau=62A0EA;Kirschblütenrosa=FAEFF3;Korallenrosa=FC8397;Kupfer=B2744F;Kupferbraun=CE733A;Mintgrün=9AE0DD;Petrolgrün=60AAA7;Pfirsichrosa=F7CFD4;Pink-Grün=FF0080/00FF40;Reines Rot=C31C31;Rot=ED646B;Rot-Blau-Grün=FF0000/0000FF/00FF00;Rot-Gelb-Blau=E34044/E9DD52/4A42F0;Schwarz=4B4B4C;Schwarz-Grün=668000;Schwarz-Lila=000000/AE00FF;Schwarz-Rot=000000/C80181;Silber=C9D0D4;Stechpalmengrün=408E67;Violett=7422AA;Weiß=FFFFFF"],
["PLA Red Copper", 13, "Rotkupfer=E74804"],
["PLA-CF", 4, "Blau=2E437D;Braun=5C3D31;Grau=858590;Grün=0F775F;Lila=69419A;Rot=AE494B;Schwarz=000000"],
["PLA Wood", 8, "Birke=DFD1C4;Eiche/Hellbraun=C4AC99;Holz (gefüllt)=C8A36F;Mittelbraun=B6825D;Olivbraun=746D49;Rosenholz=60433F;Teak=624133;Walnuss=773F1A"],
["PLA Marble", 11, "Dunkelrot=6E1C20;Eisgrau=D5DFE7;Marmor=ACB1B1;Zementgrau=6C6C6C;Ziegelrot=A5472C"],
["PLA Galaxy", 12, "Blau=0E3D6C;Lila=34276E;Pfauenblau=1C506D;Schwarz=0D162C"],
["PLA Sparkle", 14, "Dunkelgrau=45474B;Dunkelgrün=004000;Gold=EFBC18;Grün=113A2C;Helltürkis=36B7B2;Kupferrot=BF5043;Lila=413B53;Olivgrün=38571A;Rot=601815;Schwarz=161616;Silber=878A8F;Türkis=097A7C;Violettgrau=1A132A"],
["PLA Metallic", 0, "Blau=2E4560;Bronze=4A2F26;Gold=6B5A4A;Goldgelb=D4AF37;Grasgrün=296E01;Grün=34523F;Kupfer=A37E67;Messing=785700;Stahlblau=597C9F"],
["PLA Glow", 0, "Blau=64B0FF;Gelb=E7E278;Grün=96D35F;Orange=F8B287;Rosa-Orange=FA9D96/F3CA81"],
["PLA Translucent", 0, "Feuerrot=FF0000;Gelb=FFD100;Grün=008755;Hellblau=5BC2E7;Hellgrau=898D8D;Helllila=8B84D7;Kristallweiß=FDFCF1;Rosa=F67599;Rosenrot=DA1984;Rot=C5003E"],
["PETG", 256, "Beige=EDE8D0;Blau=0042AA;Braun=583400;Gelb=FFFF00;Grau=8F949B;Grün=00CC33;~Knochenweiß=E3DAC9;Olivgrün=3C5415;Orange=F08000;Rosa=F092B3;Rot=C01616;Schwarz=000000;Silber=848484;Space-Grau=7E7E7E;Transparent=FFFFFF;Türkis=0BE0C7;Weiß=FFFFFF"],
["PETG Pro", 259, "Blau=2240AF;Burgunderrot=9C2129;Gelb=FBEC07;Grau=8F949B;Grün=00B35F;Hellblau=339BF7;Lila=603BA0;Olivgrün=25460F;Rosa=F67599;Rot=EA140E;Schwarz=000000;Silber=9F9F9F;Space-Grau=66676C;Weiß=FFFFFF"],
["Rapid PETG", 261, "Beige=F4E0B8;Blau=2240AF;Braun=9E6A4B;Gelb=FBEC07;Grau=8F949B;Grün=00B35F;Hellgrau=C3C4C6;Mehrfarbig=DE2121/C7EB47/F3EB12/D2940F;Orange=FD7C18;Rot=EA140E;Schwarz=000000;Silber=9F9F9F;Space-Grau=7E7E7E;Transparent=F3F3F3;Weiß=FFFFFF"],
["PETG HF", 256, "Beige=F4E0B8;Blau=2240AF;Braun=9E6A4B;Gelb=FBEC07;Grau=8F949B;Grün=00B35F;Orange=FD7C18;Rot=EA140E;Schwarz=000000;Space-Grau=7E7E7E;Transparent=F3F3F3;Weiß=FFFFFF"],
["PETG Translucent", 260, "Bernstein=BB762B;Blau=1C94E3;Dunkelblau=0D71CD;Eisblau=D3EFFF;Flieder=A366CC;Grün=00B5B8;Hellblau=61B0FF;Hellrosa=E6BCE1;Lila=E142EA;Magenta=981B70;Orange=F97101;Rauchgrau=444444"],
["PETG-CF", 257, "Blau=2E437D;Dunkelgrau=324B4F;Dunkelviolett=560896;Grau=858590;Grün=0F775F;Lila=69419A;Rot=AE494B;Schwarz=000000"],
["PETG-GF", 258, "Grau=858590;Schwarz=0C0908;Weiß=FFFFFF"],
["PET-CF", 3841, "Schwarz=282828"],
["ABS", 512, "Blau=0000FF;Cyan=A8E0BB;Dunkelblau=0B2340;Gelb=FDE249;Grau=8F949B;Grün=38AF69;Hellblau=45C8D6;~Himmelblau=32D0EC;Lila=7629A3;~Marineblau=2D3F6F;~Olivgrün=25460F;Orange=CC622D;~Orangegelb=FFAE00;Rosa=E68697;Rot=FF0000;Schwarz=000000;Weiß=FFFFFF"],
["ASA", 2048, "Blau=0C2388;Blau (Farbwechsel)=005CB8;Grau=8F949B;Grün=00CC33;Rot=D61212;Schwarz=000000;Tiefschwarz=000000;Warmweiß=FFFFFF;Weiß=FFFFFF"],
["ASA-CF", 2049, "Blau=2E437D;Grau=858590;Grün=007700;Rot=AE494B;Sand=95866F;Schwarz=000000"],
["TPU 95A", 769, "Blau=2240AF;Grau=8F949B;Grün=08E327;Hellblau=077FD5;Petrol=00968F;Rot=EA140E;Schwarz=000000;Transluzent=F5F5F5;Weiß=FFFFFF"],
["Rapid TPU 95A", 770, "Rot=EA140E;Schwarz=000000;Weiß=FFFFFF"],
["PC", 1536, "Schwarz=000000;Transparent=B0B0B0;Transparentschwarz=3E4654;Weiß=FFFFFF"],
["PC-FR", 1538, "Schwarz=000000;~Weiß=FFFFFF"],
["PAHT-CF", 1026, "Schwarz=000000"],
["PA612-CF", 1025, "Schwarz=000000"],
["PETG Glitter", 256, "Blau=273D70;Braun=9E6A4B;Gelb=C2B709;Grün=1ABC83;Lila=A78CC7;Magenta=B65A91;Olivgrün=3B432E;Orange=F08000;Rosa=F9B0BD;Schwarz=000000;Silber=BFBFBF"],
["PETG+ Pro", 259, "Hellgrau=B4BFCB;Schwarz=080808"],
["PLA+ Matte", 1, "Hellblau=9ACCFE;Orange=FF9500;Taupe=B1AA95"],
["PLA+ Tough", 1, "Blau=182C9E;Himmelblau=30D2EF;Rosa=F4A2B1;Rot=C53B34;Schwarz=000000"],
["TPU", 768, "Schwarz=000000;Weiß=FFFFFF"],
["TPU 72D", 768, "Blau=1E00FF;Gelb=FFFF00;Schwarz=000000;Weiß=FFFFFF"],
["TPU Silk", 768, "Nachtblau=141A64"],
["PPS-CF", 3585, "Schwarz=000000"]
];
const MAT = { PLA: '00807665', PETG: '80698471', ABS: '00656683', TPU: '00848085', PA: '00008065', CPE: '00678069', PC: '00008067', PVA: '00808665', ASA: '00658365', BVOH: '42564F48', EVA: '00455641', HIPS: '48495053', PP: '00005050', PPA: '00505041', PPS: '00505053', PET: '00806984' };
const GENERIC = 'Schwarz=000000;Weiß=FFFFFF;Grau=8F949B;Silber=C0C0C0;Rot=EA140E;Orange=FD7C18;Gelb=FBEC07;Grün=00B35F;Neongrün=08E327;Türkis=23C5C5;Hellblau=32D0EC;Blau=2240AF;Lila=603BA0;Rosa=F9B0BD;Braun=9E6A4B;Beige=F4E0B8;Gold=E1BB31';
const parse = (t) => t.split(';').map((x) => { const [n, c] = x.split('='); return { name: n.replace('~', ''), est: n[0] === '~', hex: c.split('/').map((y) => '#' + y) }; });
// Ein Tag speichert nur eine Farbe: bei mehrfarbigen Spulen die erste, die nicht Schwarz ist.
const main = (c) => c.hex.find((x) => x !== '#000000') || c.hex[0];
const lineOf = (s) => (s.brand === 'elegoo' ? LINES[s.line] : [V[s.code][1], s.code, GENERIC]);
// Grundfarben als Felder, alle Abstufungen im Dropdown
const TOP = ['Schwarz', 'Weiß', 'Grau', 'Rot', 'Blau', 'Grün', 'Gelb', 'Orange', 'Lila', 'Rosa', 'Braun', 'Beige', 'Holz', 'Türkis', 'Cyan', 'Silber', 'Gold', 'Bronze', 'Kupfer'];
const KEY = 'elegoo-rfid-card-3';
const h = (n, len) => n.toString(16).toUpperCase().padStart(len, '0');

// Liefert [[Seite, 8 Hex-Zeichen, Beschreibung], ...] oder wirft bei ungültiger Eingabe.
function build(s) {
  const code = lineOf(s)[1], v = V[code];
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
    [18, MAT[v[0]], `Material ${v[0]}`],
    [19, h(code, 4) + '0000', `Variante ${v[1]}`],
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
:focus-visible{outline:2px solid var(--acc,#ff6b1a);outline-offset:2px}
.seg{display:grid;grid-template-columns:1fr 1fr;margin-bottom:14px;border:1px solid #3a3f48;border-radius:8px;overflow:hidden}
.seg button{height:44px;background:#121418;color:#cfd3da;border:0;font:inherit;cursor:pointer}
.seg button[aria-pressed=true]{background:var(--acc,#ff6b1a);color:var(--on-acc,#121418);font-weight:700}
.seg button:focus-visible{outline-offset:-3px;outline-color:#e6e3dd}
.f{margin-bottom:14px}
.sw{display:grid;grid-template-columns:repeat(var(--n,5),minmax(52px,1fr));gap:5px;margin:0 -3px 6px;padding:3px;overflow-x:auto}
.sw button{display:flex;flex-direction:column;align-items:center;gap:5px;min-height:80px;padding:9px 0;text-align:center;background:#121418;border:1px solid #3a3f48;border-radius:8px;color:#e6e3dd;font:12px/1.2 Roboto,'Helvetica Neue',Arial,sans-serif;cursor:pointer}
.sw span{max-width:100%;hyphens:auto;overflow-wrap:anywhere}
.sw i{flex:none;width:36px;height:36px;border-radius:50%;border:1px solid #6c737e;box-sizing:border-box}
#more{margin-bottom:8px}#more[hidden]{display:none}#more.on{border-color:var(--acc,#ff6b1a);box-shadow:0 0 0 1px var(--acc,#ff6b1a)}
.sw button[aria-pressed=true]{border-color:var(--acc,#ff6b1a);box-shadow:0 0 0 1px var(--acc,#ff6b1a)}
.hint{font-size:12px;line-height:1.5;color:#a3aab5;margin:0}.f .hint,#cnote{margin:6px 0 14px}.hint:empty{display:none}
textarea{box-sizing:border-box;width:100%;height:148px;resize:vertical;background:#0e1013;border:1px solid #3a3f48;border-radius:8px;color:#e6e3dd;font:inherit;font-size:13px;line-height:1.5;padding:10px;word-break:break-all}
.copy{width:100%;height:48px;margin:10px 0 14px;background:var(--acc,#ff6b1a);color:var(--on-acc,#121418);border:0;border-radius:8px;font:inherit;font-weight:700;cursor:pointer}
.copy:disabled{opacity:.4;cursor:default}
.err{color:#ff7a7a;margin:0 0 10px;font-size:13px}.err:empty{display:none}
ol{margin:0 0 12px;padding-left:20px;line-height:1.6;font-size:13px;color:#cfd3da}
b{color:#e6e3dd}.warn{color:#f5c542}
table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}td{padding:5px 6px 5px 0;border-bottom:1px dotted #2e333c}td:last-child{color:#a3aab5}
summary{cursor:pointer;color:#cfd3da;font-size:13px;padding:6px 0}`;

class ElegooRfidCard extends HTMLElement {
  setConfig(config) {
    this.config = config || {};
    if (this.shadowRoot) return;
    this.s = { brand: 'elegoo', line: 0, code: 0, name: 'Schwarz', color: '#000000', min: '190', max: '230', dia: 175, weight: '1000' };
    try {
      const o = JSON.parse(localStorage.getItem(KEY));
      if (o && LINES[o.line] && V[o.code] && ['elegoo', 'generic'].includes(o.brand) && [175, 285, 300].includes(o.dia)) this.s = { ...this.s, ...o };
    } catch (e) { /* ohne Speicher weiter */ }
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap"><div>
<div class="lab">Hersteller</div><div class="seg" id="brand"><button type="button" data-b="elegoo">ELEGOO</button><button type="button" data-b="generic">Generic</button></div>
<div class="row" style="margin-bottom:0"><div><label for="mat">Filament</label><select id="mat"></select></div><div><label for="fil">Variante</label><select id="fil"></select></div></div><div class="f"><p class="hint" id="note"></p></div>
<div class="lab">Farbe</div><div class="sw" id="sw" lang="de"></div><select id="more" aria-label="Farbabstufungen"></select><p class="hint" id="cnote"></p>
<div class="row"><div><label for="pick">Freie Farbe</label><input type="color" id="pick"></div><div><label for="hex">Hex-Wert</label><input id="hex" maxlength="7" spellcheck="false" autocomplete="off"></div></div>
<div class="row"><div><label for="min">Düse min (°C)</label><input id="min" type="number" inputmode="numeric"></div><div><label for="max">Düse max (°C)</label><input id="max" type="number" inputmode="numeric"></div></div>
<div class="row"><div><label for="weight">Gewicht (g)</label><input id="weight" type="number" inputmode="numeric" list="wl"><datalist id="wl"><option>250<option>500<option>750<option>1000</datalist></div>
<div><label for="dia">Durchmesser</label><select id="dia"><option value="175">1,75 mm</option><option value="285">2,85 mm</option><option value="300">3,00 mm</option></select></div></div>
</div><div>
<label for="out">Code für NFC Tools</label><textarea id="out" readonly></textarea>
<p class="err" id="err" role="alert"></p><button type="button" class="copy" id="copy">Code kopieren</button>
<ol><li>App <b>NFC Tools</b> öffnen: <b>Andere → Erweiterte NFC-Befehle</b> (nicht „Schreiben“).</li><li>Code ins Datenfeld einfügen und ausführen.</li><li>Leeren <b>NTAG213</b>-Sticker (215/216 geht auch) ans Handy halten, bis der Haken erscheint.</li></ol>
<p class="hint warn">Tag nicht sperren und kein Passwort setzen. Sperren ist endgültig.</p>
<details><summary>Speicherseiten anzeigen</summary><table><tbody id="tab"></tbody></table></details>
</div></div></ha-card>`;
    const $ = this.$ = (id) => root.getElementById(id);
    root.querySelectorAll('#brand button').forEach((b) => { b.onclick = () => { if (this.s.brand !== b.dataset.b) { this.s.brand = b.dataset.b; this.pickLine(); } }; });
    $('mat').onchange = (e) => { this.setVar(this.items().find((x) => x[2] === e.target.value)[0]); };
    $('more').onchange = (e) => this.setColor(this.colors[e.target.value]);
    $('fil').onchange = (e) => this.setVar(e.target.value);
    $('dia').onchange = (e) => { this.s.dia = Number(e.target.value); this.update(); };
    for (const k of ['min', 'max', 'weight']) $(k).oninput = (e) => { this.s[k] = e.target.value; this.update(); };
    $('pick').oninput = (e) => { this.s.name = ''; this.s.color = $('hex').value = e.target.value.toUpperCase(); this.update(); };
    $('hex').oninput = (e) => { const t = e.target.value.trim(); this.s.name = ''; this.s.color = t.startsWith('#') ? t : '#' + t; this.update(); };
    $('copy').onclick = () => this.copy();
    this.fill();
  }
// Akzentfarbe aus dem Helfer des Drucker-Dashboards, Format "Name #rrggbb"
  set hass(hass) {
    const st = hass.states[(this.config && this.config.accent_entity) || 'input_select.p3d_farbschema'];
    const m = st && st.state.match(/#[0-9a-f]{6}/i), acc = m ? m[0] : '#ff6b1a';
    if (acc === this.acc) return;
    this.acc = acc;
    const [r, g, b] = [1, 3, 5].map((n) => { const v = parseInt(acc.substr(n, 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    this.style.setProperty('--acc', acc);
    this.style.setProperty('--on-acc', 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#121418' : '#ffffff');
  }
  // [[Wert, Name, Material], ...] für den gewählten Hersteller
  items() {
    return this.s.brand === 'elegoo' ? LINES.map((x, i) => [i, x[0], V[x[1]][0]]) : Object.entries(V).map(([c, x]) => [c, x[1] + (x[4] ? ' *' : ''), x[0]]);
  }
  setVar(v) { this.s[this.s.brand === 'elegoo' ? 'line' : 'code'] = Number(v); this.pickLine(); }
  setColor(c) { this.s.name = c.name; this.s.color = this.$('hex').value = main(c); this.update(); }
  // Neues Filament: Temperaturen übernehmen, gleichnamige Farbe behalten, sonst die erste nehmen
  pickLine() {
    const { s } = this, l = lineOf(s), cs = parse(l[2]), c = cs.find((x) => x.name === s.name) || cs.find((x) => x.name === 'Schwarz') || cs[0];
    s.min = String(V[l[1]][2]); s.max = String(V[l[1]][3]); s.name = c.name; s.color = main(c);
    this.fill();
  }
  fill() {
    const { $, s } = this, el = s.brand === 'elegoo', l = lineOf(s), v = V[l[1]], mat = v[0], items = this.items();
    $('mat').innerHTML = [...new Set(items.map((x) => x[2]))].map((m) => `<option>${m}</option>`).join('');
    $('mat').value = mat;
    $('fil').innerHTML = items.filter((x) => x[2] === mat).map((x) => `<option value="${x[0]}">${x[1]}</option>`).join('');
    $('fil').value = el ? s.line : s.code;
    this.shadowRoot.querySelectorAll('#brand button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.b === s.brand));
    const notes = [];
    if (el && l[0].toLowerCase() !== v[1].toLowerCase()) notes.push(`Der Drucker kennt ${l[0]} nicht. Auf den Tag kommt ${v[1]}.`);
    else if (v[4]) notes.push('* fehlt in der ELEGOO-Liste des CC2. Eventuell erscheint nur das Grundmaterial.');
    if (!el) notes.push('Der Drucker zeigt als Marke trotzdem ELEGOO. Für Generic ist kein Tag-Code bekannt.');
    $('note').textContent = notes.join(' ');
    this.colors = parse(l[2]);
    const label = (c) => c.name + (c.est ? ' ≈' : '');
    const all = this.colors.map((c, i) => i), pos = (i) => TOP.indexOf(this.colors[i].name);
    let base = all.filter((i) => pos(i) >= 0).sort((a, b) => pos(a) - pos(b)).slice(0, 16);
    // Filamente ganz ohne Grundfarbe (z. B. PLA Wood): alle Farben als breitere Felder
    const wide = !base.length;
    if (wide) base = all;
    // höchstens zwei Reihen; auf schmalen Bildschirmen seitlich wischbar
    $('sw').style.setProperty('--n', Math.max(wide ? 3 : 5, Math.ceil(base.length / 2)));
    const rest = all.filter((i) => !base.includes(i));
    $('sw').innerHTML = base.map((i) => { const c = this.colors[i], n = c.hex.length; return `<button type="button" data-i="${i}"><i style="background:${n > 1 ? `linear-gradient(90deg,${c.hex.map((x, k) => `${x} ${k * 100 / n}% ${(k + 1) * 100 / n}%`).join(',')})` : c.hex[0]}"></i><span>${label(c)}</span></button>`; }).join('');
    $('sw').scrollLeft = 0;
    $('more').innerHTML = `<option value="" disabled>Farbabstufungen (${rest.length})</option>` + rest.map((i) => `<option value="${i}">${label(this.colors[i])}</option>`).join('');
    $('more').hidden = !rest.length;
    this.shadowRoot.querySelectorAll('.sw button').forEach((b) => { b.onclick = () => this.setColor(this.colors[b.dataset.i]); });
    for (const k of ['dia', 'min', 'max', 'weight']) $(k).value = s[k];
    $('hex').value = s.color;
    this.update();
  }
  update() {
    const { $, s } = this;
    let pages = [], err = '';
    try { pages = build(s); } catch (e) { err = e.message; }
    if (/^#[0-9a-f]{6}$/i.test(s.color)) $('pick').value = s.color.toLowerCase();
    this.shadowRoot.querySelectorAll('.sw button').forEach((b) => b.setAttribute('aria-pressed', this.colors[b.dataset.i].name === s.name));
    const ci = this.colors.findIndex((x) => x.name === s.name), c = this.colors[ci];
    const inMore = ci >= 0 && !!$('more').querySelector(`option[value="${ci}"]`);
    $('more').value = inMore ? String(ci) : '';
    $('more').classList.toggle('on', inMore);
    $('cnote').textContent = [c && c.hex.length > 1 ? 'Ein Tag speichert nur eine Farbe. Den Wert kannst du unten ändern.' : '', this.colors.some((x) => x.est) ? '≈ Farbwert ergänzt, nicht vom Hersteller für dieses Filament.' : ''].filter(Boolean).join(' ');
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
