/* ====== EDIT DI SINI SAJA ====== */
const CONFIG = {
  mulai: "2025-11-10T00:00:00+07:00", tampil: "10 november 2025",
  lagu: "Wanziteeslo", // id video youtube
  foto: [], // contoh: [["foto/1.jpg","pertama kali jalan bareng"],["foto/2.jpg","senyum sayang"]]
  bulan: [
    "bulan malu... soalnya sayang jauh lebih bersinar.",
    "bulan cuma pinjam cahaya. kalau hafizz, pinjam semangat dari sayang.",
    "bulan bilang: titip salam buat aliaa. katanya hafizz nggak berhenti ngomongin sayang.",
    "malam ini bulan sengaja terang, biar sayang nggak merasa sendirian.",
    "bulan ikut tersenyum tiap hafizz mikirin sayang."
  ],
  harapan: ["semoga sayang tidur nyenyak dan mimpi indah", "semoga besok sayang bangun dengan hati yang ringan", "semoga hafizz selalu jadi tempat pulang buat sayang",
    "semoga setiap langkah sayang dijaga", "semoga tawa sayang nggak pernah redup", "semoga kita terus saling menjaga"],
  alasan: [
    ["seperti bulan", "sayang menerangi malam-malam hafizz yang gelap, tanpa pernah minta apa-apa."],
    ["pasang surut", "sayang tetap sabar di hari hafizz naik turun. itu cinta yang hafizz kagumi."],
    ["senyum sabit", "senyum sayang melengkung kayak bulan sabit. lihat itu, hafizz lupa capek."],
    ["tenang", "hadir sayang tuh kayak malam yang tenang. hafizz bisa bernapas lega."],
    ["setia", "bulan selalu kembali ke langit yang sama. hafizz juga mau selalu kembali ke sayang."],
    ["bersinar", "sayang punya cahaya sendiri. hafizz bersyukur boleh ada di dekatnya."]
  ],
  ramalan: [
    "bulan meramalkan: sebentar lagi sayang dapat kabar baik, dan hafizz ada di baliknya.",
    "bulan melihat sebuah pelukan hangat di masa depan dekat. pemerannya sayang dan hafizz.",
    "minggu ini sayang akan tertawa sampai perutnya sakit. hafizz yang bikin, bulan sudah mencatat.",
    "akan ada kejutan kecil yang manis buat sayang. katanya sih, bentuknya makanan favorit.",
    "bulan melihat sayang berhasil dalam hal yang sedang diperjuangkan. hafizz di barisan depan buat tepuk tangan.",
    "bulan bilang: sayang adalah jawaban dari doa yang hafizz ulang-ulang.",
    "hari baik buat sayang. apa pun yang sayang mulai, hafizz doakan lancar.",
    "ramalan paling jujur: hafizz bakal terus sayang sama sayang. bulan jadi saksinya."
  ],
  bukakalau: [
    ["buka kalau sayang kangen hafizz", "kangen itu tanda hati kita saling tarik. lihat bulan malam ini: hafizz juga lagi menatap bulan yang sama, sambil memikirkan sayang."],
    ["buka kalau sayang lagi sedih", "peluk jauh dari hafizz. sedih sayang boleh dikeluarkan, nggak usah ditahan. hafizz di sini, dengerin sampai sayang lega."],
    ["buka kalau sayang susah tidur", "tarik napas pelan. bayangin bulan menjaga sayang dari atas sana, dan hafizz berdoa supaya sayang tidur nyenyak. selamat malam, sayang."],
    ["buka kalau sayang lagi kesal sama hafizz", "oke, hafizz minta maaf dulu. kalau sayang sudah tenang, ayo ngobrol pelan-pelan. hafizz nggak mau menang, hafizz mau damai sama sayang."]
  ],
  janji: [
    "hafizz janji jadi cahaya kecil buat sayang di hari yang gelap.",
    "hafizz janji mendengarkan sebelum membela diri.",
    "hafizz janji nggak bosan bilang terima kasih ke sayang.",
    "hafizz janji menjaga hati sayang seperti menjaga hati sendiri.",
    "hafizz janji terus kembali ke sayang, seperti bulan ke langitnya."
  ],
  surat:
`untuk aliaa, bulannya hafizz,

malam ini hafizz menulis di bawah langit yang sama dengan yang sayang lihat. katanya jarak itu cuma angka, dan bulan membuktikannya: sejauh apa pun, kita tetap memandang cahaya yang sama.

sayang tau? bulan nggak punya cahaya sendiri. dia bersinar karena memantulkan matahari. tapi sayang beda. sayang bersinar dengan cahaya sendiri, dan hafizz cuma orang beruntung yang boleh menghangat di dekatnya.

sejak 10 november 2025, hafizz belajar bahwa mencintai bukan soal kata-kata besar. tapi soal tetap ada, tetap pulang, dan tetap memilih orang yang sama, setiap malam.

jadi kalau suatu hari langit mendung dan bulan tak kelihatan, ingat satu hal: dia tetap di sana, begitu juga hafizz.

hafizz sayang aliaa. setinggi bulan, sedalam malam. 🌙

yang selalu menatap bulan sambil mikirin sayang,
hafizz`
};
/* ================================= */

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s), rnd = (a, b) => a + Math.random() * (b - a);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* fase bulan */
const SYN = 29.530588853, EPOCH = Date.UTC(2000, 0, 6, 18, 14), DAY = 864e5;
const phaseAt = t => (((t - EPOCH) / DAY / SYN) % 1 + 1) % 1, illum = p => (1 - Math.cos(2 * Math.PI * p)) / 2;
const pname = p => p < .03 || p > .97 ? "bulan baru" : p < .22 ? "sabit muda" : p < .28 ? "separuh awal" : p < .47 ? "cembung awal" : p < .53 ? "purnama" : p < .72 ? "cembung akhir" : p < .78 ? "separuh akhir" : "sabit tua";
const CR = [[-.25,-.2,.2,.14],[.2,.1,.24,.12],[-.05,.38,.14,.14],[.32,-.32,.1,.15],[-.38,.2,.12,.13],[.05,-.05,.09,.1],[.45,.3,.08,.12]];
function moon(c, p){
  const s = c.width, x = c.getContext("2d"), r = s * .36, m = s / 2, k = Math.cos(2 * Math.PI * p), P = Math.PI, rx = r * Math.abs(k);
  x.clearRect(0, 0, s, s);
  let g = x.createRadialGradient(m, m, r * .95, m, m, s / 2); g.addColorStop(0, "rgba(255,236,190,.4)"); g.addColorStop(1, "rgba(255,236,190,0)");
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  x.fillStyle = "#1b2447"; x.beginPath(); x.arc(m, m, r, 0, 7); x.fill();
  x.save(); x.beginPath();
  if(p < .5){ x.arc(m, m, r, -P / 2, P / 2, false); k > 0 ? x.ellipse(m, m, rx, r, 0, P / 2, -P / 2, true) : x.ellipse(m, m, rx, r, 0, P / 2, 3 * P / 2, false); }
  else { x.arc(m, m, r, P / 2, 3 * P / 2, false); k > 0 ? x.ellipse(m, m, rx, r, 0, 3 * P / 2, P / 2, true) : x.ellipse(m, m, rx, r, 0, -P / 2, P / 2, false); }
  x.closePath(); x.clip();
  g = x.createRadialGradient(m - r * .2, m - r * .2, r * .1, m, m, r); g.addColorStop(0, "#fffaf0"); g.addColorStop(1, "#d8cca6");
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  CR.forEach(([a, b, q, al]) => { x.fillStyle = `rgba(120,112,90,${al})`; x.beginPath(); x.arc(m + a * r, m + b * r, q * r, 0, 7); x.fill(); });
  x.restore();
}
let curP = phaseAt(Date.now()); moon($("#moon"), curP);
const dn = Math.round(((.5 - curP + 1) % 1) * SYN);
$("#mooninfo").textContent = Math.abs(curP - .5) < .02 ? "malam ini bulan purnama, sayang 🌕" : `bulan malam ini: ${pname(curP)}, ${Math.round(illum(curP) * 100)}% terang. purnama berikutnya ${dn} hari lagi.`;
const hr = new Date().getHours();
$("#greet").textContent = hr >= 18 || hr < 5 ? "selamat malam, sayang. bulan sudah nunggu dari tadi 🌙" : "bulannya lagi ngumpet di balik siang, tapi tetap nungguin sayang 🌙";

/* langit: bintang, bintang jatuh, debu bulan */
const sc = $("#stars"), sx = sc.getContext("2d"); let W, H, mx = 0, my = 0, S = [], sh = [], pt = [], nextSh = 150;
function size(){ W = sc.width = innerWidth; H = sc.height = innerHeight; }
addEventListener("resize", size); size();
for(let i = 0; i < 170; i++) S.push({ x: rnd(0, W), y: rnd(0, H * .85), r: rnd(.4, 1.6), d: rnd(.2, 1), p: rnd(0, 6), s: rnd(.01, .04) });
addEventListener("pointermove", e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
const GC = ["#ffe3a3", "#fff6dd", "#ffb8d1", "#cdd7ff"];
function burst(x, y, n){ if(reduce) return; for(let i = 0; i < n; i++) pt.push({ x, y, vx: rnd(-2.5, 2.5), vy: rnd(-3.5, -.5), l: rnd(40, 90), r: rnd(1, 2.8), c: GC[i % 4] }); if(pt.length > 300) pt.splice(0, pt.length - 300); }
const boom = n => { const r = $("#moonwrap").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); };
function frame(){
  sx.clearRect(0, 0, W, H);
  S.forEach(s => { s.p += s.s; sx.globalAlpha = .45 + .55 * Math.sin(s.p); sx.fillStyle = "#fff"; sx.beginPath(); sx.arc((s.x - mx * s.d * 24 + W) % W, s.y - my * s.d * 16, s.r, 0, 7); sx.fill(); });
  if(--nextSh < 0){ nextSh = rnd(4, 9) * 60; sh.push({ x: rnd(W * .3, W), y: rnd(0, H * .3), vx: -rnd(7, 11), vy: rnd(3, 5), l: 55 }); }
  sh.forEach(s => {
    s.x += s.vx; s.y += s.vy; s.l--;
    const g = sx.createLinearGradient(s.x, s.y, s.x - s.vx * 7, s.y - s.vy * 7); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)");
    sx.globalAlpha = Math.min(1, s.l / 20); sx.strokeStyle = g; sx.lineWidth = 2; sx.beginPath(); sx.moveTo(s.x, s.y); sx.lineTo(s.x - s.vx * 7, s.y - s.vy * 7); sx.stroke();
  });
  sh = sh.filter(s => s.l > 0);
  pt.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .03; p.l--; sx.globalAlpha = Math.max(0, p.l / 50); sx.fillStyle = p.c; sx.beginPath(); sx.arc(p.x, p.y, p.r, 0, 7); sx.fill(); });
  pt = pt.filter(p => p.l > 0); sx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
frame();

/* musik youtube */
let yt, ytReady = false, wantPlay = false;
const sct = document.createElement("script"); sct.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sct);
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player("yt", { videoId: CONFIG.lagu, playerVars: { loop: 1, playlist: CONFIG.lagu, playsinline: 1 },
    events: { onReady: () => { ytReady = true; if(wantPlay) yt.playVideo(); } } });
};
function music(on){ wantPlay = on; $("#mus").classList.toggle("on", on); if(ytReady) on ? yt.playVideo() : yt.pauseVideo(); }
$("#mus").onclick = () => music(!$("#mus").classList.contains("on"));

/* menyalakan bulan: tahan */
const mw = $("#moonwrap"); let lit = false, holding = false, hv = 0, mq = 0, bt;
const setHold = v => { mw.style.setProperty("--lit", v); $("#ring circle").style.strokeDashoffset = 1 - v; };
mw.oncontextmenu = () => false;
mw.addEventListener("pointerdown", () => {
  if(lit) return; holding = true; const t0 = performance.now() - hv * 1400;
  const step = n => { if(!holding || lit) return; hv = Math.min(1, (n - t0) / 1400); setHold(hv); hv >= 1 ? ignite() : requestAnimationFrame(step); };
  requestAnimationFrame(step);
});
const rel = () => { if(lit) return; holding = false; (function d(){ if(holding || lit) return; hv = Math.max(0, hv - .04); setHold(hv); if(hv > 0) requestAnimationFrame(d); })(); };
["pointerup", "pointerleave", "pointercancel"].forEach(ev => mw.addEventListener(ev, rel));
mw.onclick = e => { if(!lit){ if(e.detail === 0) ignite(); return; } moonTap(); };
function ignite(){
  if(lit) return; lit = true; holding = false; setHold(1); document.body.classList.add("lit");
  $("#mus").hidden = false; music(true); boom(90); navigator.vibrate?.([30, 40, 30]);
  $("#hint").textContent = "sentuh bintangnya satu-satu. atau sentuh bulan, atau sentuh langit ✨";
  $("#prog").textContent = `0 / ${ST.length} bintang menyala`;
}
function moonTap(){
  const b = $("#bub"); mw.classList.add("blush"); b.textContent = CONFIG.bulan[mq++ % CONFIG.bulan.length];
  b.classList.remove("on"); void b.offsetWidth; b.classList.add("on"); boom(24); navigator.vibrate?.(15);
  clearTimeout(bt); bt = setTimeout(() => mw.classList.remove("blush"), 2300);
}

/* rasi bintang (menu) */
const ST = [["waktu","bulan malam kita",14,19],["alasan","kenapa sayang",86,23],["ramal","ramalan bulan",91,60],["buka","buka kalau...",72,85],["ikrar","ikrar di bawah bulan",28,85],["surat","surat bulan",9,60]];
if(CONFIG.foto.length) ST.splice(4, 0, ["foto", "potret kita", 50, 76]);
const done = new Set(); let finaled = false;
ST.forEach(([id, lb, x, y], i) => {
  const n = ST[(i + 1) % ST.length];
  $("#lines").insertAdjacentHTML("beforeend", `<line id="ln${i}" x1="${x}%" y1="${y}%" x2="${n[2]}%" y2="${n[3]}%"/>`);
  const b = document.createElement("button"); b.className = "st"; b.style.cssText = `left:${x}%;top:${y}%`; b.innerHTML = `<i>✦</i><span>${lb}</span>`;
  b.onclick = () => {
    const first = !done.has(id); b.classList.add("on"); done.add(id);
    const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 28); navigator.vibrate?.(20);
    ST.forEach((s, j) => { if(done.has(s[0]) && done.has(ST[(j + 1) % ST.length][0])) $("#ln" + j).classList.add("lit"); });
    $("#prog").textContent = `${done.size} / ${ST.length} bintang menyala`;
    setTimeout(() => openPanel(id), first ? 500 : 50);
  };
  $("#cons").append(b);
});

/* titip harapan ke langit */
let wn = 0;
$("#sky").addEventListener("pointerdown", e => {
  if(!lit || (e.target !== $("#sky") && e.target !== sc)) return;
  const g = $("#sky"), s = document.createElement("i"), w = document.createElement("div");
  s.className = "ws"; s.textContent = "✦"; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
  w.className = "wt"; w.textContent = CONFIG.harapan[wn++ % CONFIG.harapan.length];
  w.style.cssText = `left:${Math.min(Math.max(e.clientX, 100), innerWidth - 100)}px;top:${Math.max(e.clientY + 18, 90)}px`;
  g.append(s, w); setTimeout(() => { s.remove(); w.remove(); }, 4300);
  burst(e.clientX, e.clientY, 14); navigator.vibrate?.(10);
  $("#hint").textContent = `${wn} harapan sudah hafizz titipkan ke bulan 🌙`;
});

/* panel isi */
let timer;
const start = new Date(CONFIG.mulai).getTime(), N = Math.max(0, Math.floor((Date.now() - start) / DAY));
const fmt = t => new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).toLowerCase();
const P = {
  waktu: () => [`<h2>malam ketika semuanya dimulai</h2><canvas id="pm" class="pmoon" width="360" height="360"></canvas><p id="pl" class="big"></p>
<input id="rg" type="range" min="0" max="${N}" value="0" aria-label="putar waktu"><p id="pd" class="sub"></p>
<div class="count"><div><b id="d"></b><span>hari</span></div><div><b id="h"></b><span>jam</span></div><div><b id="m"></b><span>menit</span></div><div><b id="s"></b><span>detik</span></div></div>
<p class="sub">geser garis di atas untuk memutar waktu dan lihat bulan di setiap harinya.</p>`,
    () => { const up = () => { const d = +$("#rg").value, t = start + d * DAY + 20 * 36e5, p = phaseAt(t);
      moon($("#pm"), p); $("#pl").textContent = `${pname(p)}, ${Math.round(illum(p) * 100)}% terang`;
      $("#pd").textContent = d === 0 ? `${fmt(t)}: bulan jadi saksi saat hafizz dan sayang resmi bersama.` : d === N ? `hari ini, hari ke-${d}: ini bulan yang sama yang sedang sayang lihat.` : `hari ke-${d} (${fmt(t)})`; };
      $("#rg").oninput = up; up(); }],
  alasan: () => [`<h2>kenapa hafizz jatuh cinta, lagi dan lagi</h2><p class="sub">balik kartunya pelan-pelan ya.</p><div class="cards">` +
    CONFIG.alasan.map(([j, t]) => `<button class="card" aria-label="buka kartu: ${j}"><span class="inner"><span class="face front">${j}<small>buka kartu</small></span><span class="face bk"><b>${j}</b>${t}</span></span></button>`).join("") + `</div>`,
    () => $$(".card").forEach(c => c.onclick = () => { c.classList.add("open"); boom(8); })],
  ramal: () => [`<h2>ramalan bulan</h2><p class="sub">pejamkan mata, pikirkan hafizz, lalu tanya bulan.</p><button id="rq" class="btn">tanya bulan 🌙</button><p id="rr" class="big" style="margin-top:1.2rem"></p><p id="rl" class="sub"></p>`,
    () => { let last = -1; $("#rq").onclick = () => { let i; do i = Math.random() * CONFIG.ramalan.length | 0; while(i === last && CONFIG.ramalan.length > 1); last = i;
      $("#rr").textContent = CONFIG.ramalan[i]; $("#rl").textContent = `tingkat kebenaran ramalan: ${rnd(93, 100) | 0}% (bulan nggak pernah bohong)`; $("#rq").textContent = "tanya lagi 🌙"; boom(20); navigator.vibrate?.(15); }; }],
  buka: () => [`<h2>buka kalau...</h2><p class="sub">simpan buat hari-hari yang sayang butuhkan.</p>` + CONFIG.bukakalau.map(([t]) => `<button class="pr">${t}</button><p class="ob" hidden></p>`).join(""),
    () => $$(".pr").forEach((b, i) => b.onclick = () => { b.classList.add("on"); const o = b.nextElementSibling; o.hidden = false; o.textContent = CONFIG.bukakalau[i][1]; boom(10); })],
  ikrar: () => [`<h2>ikrar di bawah bulan</h2><p class="sub">sentuh tiap ikrar buat menyegelnya.</p>` + CONFIG.janji.map(t => `<button class="pr">${t}</button>`).join("") + `<p id="jm" class="big"></p>`,
    () => $$(".pr").forEach(b => b.onclick = () => { b.classList.add("on"); boom(10); navigator.vibrate?.(15);
      if($$(".pr.on").length === CONFIG.janji.length) $("#jm").textContent = "janji ini sudah disaksikan bulan. hafizz jaga sampai kapan pun."; })],
  surat: () => [`<h2>surat bulan</h2><div id="text" class="letter" tabindex="0" aria-label="surat dari hafizz"></div><div style="margin-top:18px"><button id="replay" class="btn">baca lagi</button></div>`,
    () => { typeLetter(); $("#replay").onclick = typeLetter; }],
  foto: () => [`<h2>potret kita</h2><div class="pols">` + CONFIG.foto.map(([s, c], i) => `<figure class="pol" style="--r:${(i % 2 ? 1 : -1) * rnd(1, 4)}deg"><img src="${s}" alt="${c}" loading="lazy"><span>${c}</span></figure>`).join("") + `</div>`]
};
function openPanel(id){
  clearInterval(timer); const [h, init] = P[id](); $("#sbody").innerHTML = h; if(init) init(); tick();
  document.body.classList.add("sh"); $("#sheet").scrollTop = 0;
}
function closeSheet(){
  document.body.classList.remove("sh"); clearInterval(timer);
  if(done.size >= ST.length && !finaled){ finaled = true; setTimeout(finale, 700); }
}
$("#x").onclick = $("#shade").onclick = closeSheet;
addEventListener("keydown", e => { if(e.key === "Escape") closeSheet(); });
function typeLetter(){
  const box = $("#text"); clearInterval(timer);
  if(reduce){ box.textContent = CONFIG.surat; return; }
  box.textContent = ""; box.classList.add("typing"); let i = 0;
  timer = setInterval(() => { box.textContent = CONFIG.surat.slice(0, ++i); if(i >= CONFIG.surat.length){ clearInterval(timer); box.classList.remove("typing"); boom(30); } }, 32);
  box.onclick = () => { clearInterval(timer); box.classList.remove("typing"); box.textContent = CONFIG.surat; };
}
function tick(){
  if(!$("#d")) return;
  const sec = Math.max(0, Math.floor((Date.now() - start) / 1000));
  $("#d").textContent = Math.floor(sec / 86400).toLocaleString("id-ID"); $("#h").textContent = Math.floor(sec % 86400 / 3600);
  $("#m").textContent = Math.floor(sec % 3600 / 60); $("#s").textContent = sec % 60;
}
setInterval(tick, 1000);

/* penutup: bulan berubah jadi purnama */
function finale(){
  document.body.classList.add("rasi"); const p0 = curP, tg = p0 < .5 ? .5 : 1.5, t0 = performance.now();
  (function f(n){
    const k = Math.min(1, (n - t0) / 3800), e = k * k * (3 - 2 * k); moon($("#moon"), (p0 + (tg - p0) * e) % 1);
    if(k < 1) requestAnimationFrame(f); else { curP = .5; $("#fin").classList.add("on"); boom(140); navigator.vibrate?.([40, 60, 40]); }
  })(t0);
}
$("#finx").onclick = () => { $("#fin").classList.remove("on"); $("#hint").textContent = "langit ini milik sayang. sentuh langit buat menitipkan harapan ✨"; };
