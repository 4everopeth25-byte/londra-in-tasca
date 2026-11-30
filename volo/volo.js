/* Percorso in volo: sorvolo 3D delle tappe del giorno, costruito al momento dall'itinerario vero (quindi cambia con le idee approvate,
   con le scelte e con i depennamenti). MapLibre senza mappa di base: edifici, parchi e fiume di OpenStreetMap in volo/edifici.bin.gz e
   volo/base.json, percorso a piedi sulla rete pedonale (Mappa.rottaPiedi), foto libere di Wikimedia Commons in volo/img/. Funziona senza rete.
   Con movimento ridotto (o «calmo») non parte da solo: si scorre tappa per tappa con le frecce. */
const Volo = (() => {
  "use strict";
  const TAPPA_ZOOM = 16.3, PITCH = 64, VEL = 150, T_INTRO = 3.4, T_SOSTA = 3.3, T_FINE = 4.6, MAX_TAPPE = 10, CORR_M = 170;
  let dlg = null, map = null, D = null, CR = {}, FOTO = [], marc = [], raf = 0, ultimo = 0, t = 0, paused = false, auto = true, TL = [], cum = [], tot = 0, brgs = [], over = null, ultimoGrad = -1, ultimaSosta = -2, EDI = null, BASE = null;
  const $ = s => dlg.querySelector(s);
  const km1 = m => (m / 1000).toFixed(1).replace(".", ",");
  const lerp = (a, b, u) => a + (b - a) * u, ease = u => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const dm = (a, b) => { const k = Math.cos(a[1] * Math.PI / 180); return Math.hypot((b[0] - a[0]) * k * 111320, (b[1] - a[1]) * 110540); };
  const brg = (a, b) => { const k = Math.cos(a[1] * Math.PI / 180); return (Math.atan2((b[0] - a[0]) * k, b[1] - a[1]) * 180 / Math.PI + 360) % 360; };
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "");
  const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Libreria non caricata")); document.head.append(s); });
  const css = (id, href) => { if (!document.getElementById(id)) { const l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = href; document.head.append(l); } };
  const gunzip = async r => { const ab = await r.arrayBuffer(), m = new Uint8Array(ab, 0, 2); return (m[0] === 0x1f && m[1] === 0x8b) ? new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : ab; };

  /* ---------- dati: edifici a riquadri, parchi e fiume ---------- */
  async function caricaEdifici() {
    if (EDI) return EDI;
    const r = await fetch("volo/edifici.bin.gz"); if (!r.ok) throw new Error("edifici"); const ab = await gunzip(r), dv = new DataView(ab), u8 = new Uint8Array(ab);
    if (String.fromCharCode(u8[0], u8[1], u8[2]) !== "VB1") throw new Error("edifici non validi");
    const w = dv.getFloat32(3, true), s = dv.getFloat32(7, true), tw = dv.getFloat32(11, true), th = dv.getFloat32(15, true), n = dv.getUint16(19, true), idx = new Map(), base = 23 + n * 12;
    for (let i = 0; i < n; i++) { const o = 23 + i * 12; idx.set(dv.getInt16(o, true) + "," + dv.getInt16(o + 2, true), [base + dv.getUint32(o + 4, true), dv.getUint32(o + 8, true)]); }
    return (EDI = { u8, w, s, tw, th, idx });
  }
  function tile(kx, ky) {
    const e = EDI.idx.get(kx + "," + ky); if (!e) return []; const u8 = EDI.u8, out = [], ox = EDI.w + kx * EDI.tw, oy = EDI.s + ky * EDI.th; let p = e[0]; const fine = e[0] + e[1];
    const vl = () => { let v = 0, sh = 0, c; do { c = u8[p++]; v |= (c & 0x7f) << sh; sh += 7; } while (c & 0x80); return (v >>> 1) ^ -(v & 1); };
    while (p < fine) {
      const h = u8[p] / 2, nv = u8[p + 1]; let x = (u8[p + 2] | (u8[p + 3] << 8)) - 2000, y = (u8[p + 4] | (u8[p + 5] << 8)) - 2000; p += 6;
      const ring = [[ox + x / 1e5, oy + y / 1e5]]; for (let i = 1; i < nv; i++) { x += vl(); y += vl(); ring.push([ox + x / 1e5, oy + y / 1e5]); }
      ring.push(ring[0]); out.push({ h, ring });
    }
    return out;
  }
  /* edifici entro CORR_M metri dal percorso */
  function edificiLungo(route) {
    const lons = route.map(p => p[0]), lats = route.map(p => p[1]), pad = .0035, W = Math.min(...lons) - pad, E = Math.max(...lons) + pad, S = Math.min(...lats) - pad, N = Math.max(...lats) + pad;
    const camp = [], gr = new Map(), C = .002; let acc = 0;
    for (let i = 0; i < route.length - 1; i++) { const L = dm(route[i], route[i + 1]), k = Math.max(1, Math.round(L / 30)); for (let j = 0; j < k; j++) camp.push([lerp(route[i][0], route[i + 1][0], j / k), lerp(route[i][1], route[i + 1][1], j / k)]); }
    camp.push(route[route.length - 1]); camp.forEach(p => { const key = Math.floor(p[0] / C) + "," + Math.floor(p[1] / C); (gr.get(key) || gr.set(key, []).get(key)).push(p); });
    const vicino = c => { const cx = Math.floor(c[0] / C), cy = Math.floor(c[1] / C); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = gr.get((cx + a) + "," + (cy + b)); if (l) for (const p of l) if (dm(p, c) <= CORR_M) return true; } return false; };
    const out = []; const k0 = Math.floor((W - EDI.w) / EDI.tw), k1 = Math.floor((E - EDI.w) / EDI.tw), j0 = Math.floor((S - EDI.s) / EDI.th), j1 = Math.floor((N - EDI.s) / EDI.th);
    for (let kx = k0; kx <= k1; kx++) for (let ky = j0; ky <= j1; ky++) for (const b of tile(kx, ky)) { let cx = 0, cy = 0; for (const q of b.ring) { cx += q[0]; cy += q[1]; } const c = [cx / b.ring.length, cy / b.ring.length]; if (vicino(c)) out.push(b); }
    return { edi: out, box: [W, S, E, N] };
  }
  async function caricaBase() { if (BASE) return BASE; try { BASE = await (await fetch("volo/base.json")).json(); } catch { BASE = { fiume: [], verde: [] }; } return BASE; }
  const dentro = (ring, [W, S, E, N]) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of ring) { if (p[0] < a) a = p[0]; if (p[0] > b) b = p[0]; if (p[1] < c) c = p[1]; if (p[1] > d) d = p[1]; } return b >= W && a <= E && d >= S && c <= N; };

  /* ---------- tappe del giorno e percorso ---------- */
  const sintesi = (txt, max = 96) => { let x = String(txt || "").replace(/\s+/g, " ").trim(); x = x.split(/(?<=[.!?])\s/)[0] || ""; if (x.length > max) x = x.slice(0, max - 1).replace(/\s+\S*$/, "") + "…"; return x.replace(/[.]$/, ""); };
  const cercaFoto = nome => { const n = norm(nome); for (const [re, f] of FOTO) if (new RegExp(re).test(n)) return f; return null; };
  function elencoTappe(g) {
    const d = TRIP.giorni[g];
    let st = voloTappe(d).map(x => {
      const ida = !!x.idea, foto = cercaFoto(x.nome), pre = ida ? String(x.desc || "").split("Idea approvata")[0].trim() : x.desc;
      return { n: x.nome, d: ida ? (sintesi(pre) || "Proposta dal gruppo") : sintesi(pre), ll: [x.ll[1], x.ll[0]], foto, idea: ida, p: (foto ? 1 : 0) + (ida ? 3 : 0) };
    });
    if (st.length > MAX_TAPPE) {   /* troppe tappe per un video di un minuto: restano le idee, i luoghi con foto, la prima e l'ultima */
      const tieni = new Set([0, st.length - 1]); st.map((s, i) => [s.p, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, i]) => { if (tieni.size < MAX_TAPPE) tieni.add(i); });
      st = st.filter((_, i) => tieni.has(i));
    }
    return st;
  }
  async function costruisciPercorso(stops) {
    const route = []; stops.forEach(s => { s.km = 0; });
    for (let i = 0; i < stops.length; i++) {
      if (i === 0) { route.push(stops[0].ll); continue; }
      let linea = null;
      try { const r = await Mappa.rottaPiedi([stops[i - 1].ll[1], stops[i - 1].ll[0]], [stops[i].ll[1], stops[i].ll[0]]); if (r && r.linea && r.linea.length > 1) linea = r.linea; } catch { /* rete pedonale non disponibile: linea retta */ }
      if (!linea) linea = [stops[i - 1].ll, stops[i].ll];
      for (let k = 1; k < linea.length; k++) route.push(linea[k]);
      stops[i].ix = route.length - 1;
    }
    stops[0].ix = 0;
    return route;
  }

  /* ---------- percorso: posizione e direzione lungo la linea ---------- */
  function prepara(route) {
    cum = [0]; for (let i = 1; i < route.length; i++) cum.push(cum[i - 1] + dm(route[i - 1], route[i])); tot = Math.max(1, cum[cum.length - 1]);
    const n = Math.ceil(tot / 10) + 1, raw = [];
    for (let i = 0; i < n; i++) raw.push(brg(pos(i * 10), pos(Math.min(tot, i * 10 + 130))));
    for (let i = 1; i < n; i++) { while (raw[i] - raw[i - 1] > 180) raw[i] -= 360; while (raw[i] - raw[i - 1] < -180) raw[i] += 360; }
    brgs = raw.map((_, i) => { let s = 0, c = 0; for (let j = Math.max(0, i - 16); j <= Math.min(n - 1, i + 16); j++) { s += raw[j]; c++; } return s / c; });
    if (brgs.length < 2) brgs.push(brgs[0] || 0);
  }
  function pos(s) {
    s = clamp(s, 0, tot); let a = 0, b = cum.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; if (cum[m] <= s) a = m; else b = m; }
    const u = cum[b] === cum[a] ? 0 : (s - cum[a]) / (cum[b] - cum[a]), p = D.route[a], q = D.route[b];
    return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
  }
  const brgAt = s => { const x = clamp(s, 0, tot) / 10, i = Math.min(brgs.length - 2, Math.floor(x)), u = x - i; return lerp(brgs[i], brgs[i + 1], u); };

  /* ---------- linea del tempo: introduzione, voli tra le tappe, soste con la scheda, finale ---------- */
  function costruisciTL() {
    TL = []; let x = 0; const S = D.stops.map(s => s.km * 1000);
    TL.push({ k: "intro", a: x, b: x += T_INTRO });
    D.stops.forEach((s, i) => {
      if (i > 0) { const d = S[i] - S[i - 1], du = clamp(d / VEL, 2.6, 8); TL.push({ k: "volo", a: x, b: x += du, s0: S[i - 1], s1: S[i], i, d }); }
      TL.push({ k: "sosta", a: x, b: x += T_SOSTA, s: S[i], i });
    });
    TL.push({ k: "fine", a: x, b: x += T_FINE }); TL.total = x;
  }
  const seg = tt => TL.find(g => tt < g.b) || TL[TL.length - 1];
  const camAt = (s, b = 0, z = 0) => ({ center: pos(s + 28), bearing: brgAt(s) + b, zoom: TAPPA_ZOOM + z, pitch: PITCH });
  const ang = (a, b, u) => { const d = ((b - a + 540) % 360) - 180; return a + d * u; };
  function camera(tt) {
    const g = seg(tt), u = clamp((tt - g.a) / (g.b - g.a), 0, 1);
    if (g.k === "intro") { const c = camAt(0), e = ease(u); return { center: [lerp(over.center[0], c.center[0], e), lerp(over.center[1], c.center[1], e)], zoom: lerp(over.zoom, c.zoom, e), pitch: lerp(over.pitch, c.pitch, e), bearing: ang(over.bearing, c.bearing, e) }; }
    if (g.k === "volo") { const e = ease(u); return camAt(lerp(g.s0, g.s1, e), 0, -Math.min(1.7, g.d / 2800) * Math.sin(Math.PI * e)); }
    if (g.k === "sosta") { const e = ease(u); return camAt(g.s, 14 * e, .35 * e); }
    const c = camAt(tot, 14, .35), e = ease(u);
    return { center: [lerp(c.center[0], over.center[0], e), lerp(c.center[1], over.center[1], e)], zoom: lerp(c.zoom, over.zoom, e), pitch: lerp(c.pitch, over.pitch, e), bearing: ang(c.bearing, over.bearing + 20, e) };
  }

  /* ---------- schermo ---------- */
  function creaDialog() {
    if (dlg) dlg.remove();
    dlg = document.createElement("dialog"); dlg.className = "volo"; dlg.setAttribute("aria-label", "Percorso in volo del giorno");
    dlg.innerHTML = `<div class="v-cielo" aria-hidden="true"></div><div class="v-alto"><button class="v-chiudi" type="button" data-v="chiudi" aria-label="Chiudi il percorso in volo">${ic("x", 22)}</button></div><div class="v-carica" role="status">Preparo il percorso…</div>`;
    document.body.append(dlg);
    dlg.addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (b) comando(b.dataset.v); });
    dlg.addEventListener("close", chiudiTutto);
    dlg.addEventListener("keydown", e => { if (!D) return; if (e.key === "ArrowRight") { e.preventDefault(); salta(1); } else if (e.key === "ArrowLeft") { e.preventDefault(); salta(-1); } else if (e.key === " " && e.target === dlg) { e.preventDefault(); comando("gioca"); } });
  }
  function riempi() {
    const lista = D.stops.map((s, i) => `<li>${i + 1}. ${esc(s.n)}${s.idea ? " (idea approvata)" : ""}${s.d ? ": " + esc(s.d) : ""}</li>`).join("");
    const ck = D.stops.filter(s => s.foto && CR[s.foto]);
    dlg.innerHTML = `<div class="v-cielo" aria-hidden="true"></div><div class="v-mappa" id="v-mappa" aria-hidden="true"></div><div class="v-vel" aria-hidden="true"></div>
      <ol class="vh">${lista}</ol>
      <div class="v-alto"><button class="v-chiudi" type="button" data-v="chiudi" aria-label="Chiudi il percorso in volo">${ic("x", 22)}</button></div>
      <div class="v-tit" aria-hidden="true"><div class="v-occhiello">Il percorso del giorno</div><div class="v-titolo">${esc(D.data)}</div><div class="v-meta">${D.stops.length} tappe · ${km1(tot)} km di percorso</div><div class="v-sub">${esc(D.titolo)}</div></div>
      <figure class="v-scheda" aria-live="polite"><div class="v-foto"><img alt="" decoding="async"><div class="v-senza">${ic("pin", 54)}</div></div><figcaption><span class="v-idea">Idea approvata</span><b class="v-nome"></b><span class="v-desc"></span><small class="v-cred"></small></figcaption></figure>
      <div class="v-fine" aria-hidden="true"><div class="v-titolo">${esc(D.data)}</div><div class="v-meta">${D.stops.length} tappe · ${km1(tot)} km di percorso</div><p>Tutte le tappe sono nell'itinerario del giorno.</p></div>
      <div class="v-basso"><div class="v-hud"><div class="v-km"><b id="v-km">0,0 km</b><span id="v-tappa" role="status"></span></div><div class="v-barra" aria-hidden="true"><i id="v-riemp"></i>${D.stops.map(s => `<u style="left:${(s.km / (tot / 1000) * 100).toFixed(1)}%"></u>`).join("")}</div></div>
      <div class="v-ctrl"><button type="button" class="btn" data-v="prec" aria-label="Tappa precedente">${ic("chev", 20)}</button><button type="button" class="btn pri" data-v="gioca" aria-pressed="false"><span id="v-gioca">Pausa</span></button><button type="button" class="btn" data-v="succ" aria-label="Tappa successiva">${ic("chev", 20)}</button><button type="button" class="btn" data-v="ricomincia">Da capo</button><button type="button" class="btn" data-v="crediti" aria-expanded="false">Crediti</button></div></div>
      <div class="v-crediti" hidden><p><b>Crediti</b></p><p>Mappa: dati © contributori di OpenStreetMap (ODbL). Percorsi calcolati sulla rete pedonale di OpenStreetMap.</p><ul>${ck.map(s => { const c = CR[s.foto]; return `<li><b>${esc(c.luogo)}</b>: ${esc(c.titolo)}, ${esc(c.autore || "autore non indicato")}, ${esc(c.licenza)}. <a href="${esc(c.pagina)}" target="_blank" rel="noopener">Wikimedia Commons<span class="vh"> (si apre in una nuova scheda)</span></a></li>`; }).join("")}</ul></div>`;
  }
  function comando(c) {
    if (c === "chiudi") { dlg.close(); return; }
    if (!D || !map) return;
    if (c === "prec") salta(-1); else if (c === "succ") salta(1);
    else if (c === "gioca") { if (!auto) { auto = true; paused = false; } else paused = !paused; aggiornaBottoni(); if (!paused) { ultimo = performance.now(); ciclo(); } }
    else if (c === "ricomincia") { t = 0; ultimaSosta = -2; if (auto) { paused = false; aggiornaBottoni(); ultimo = performance.now(); ciclo(); } else disegna(); }
    else if (c === "crediti") { const p = $(".v-crediti"), b = $("[data-v=crediti]"); p.hidden = !p.hidden; b.setAttribute("aria-expanded", String(!p.hidden)); }
  }
  function aggiornaBottoni() { const b = dlg && $("[data-v=gioca]"); if (!b) return; $("#v-gioca").textContent = !auto ? "Anima" : paused ? "Riprendi" : "Pausa"; b.setAttribute("aria-pressed", String(!paused && auto)); }
  function salta(d) {
    const soste = TL.filter(g => g.k === "sosta"), g = seg(t); let i = g.k === "sosta" ? g.i : g.k === "volo" ? g.i - 1 : g.k === "fine" ? soste.length : -1;
    i = clamp(i + d, 0, soste.length - 1); t = soste[i].a + .35; ultimaSosta = -2;
    if (!auto || paused) disegna(); else ultimo = performance.now();
  }

  /* ---------- disegno di un fotogramma ---------- */
  function disegna() {
    if (!map || !dlg) return; const tt = clamp(t, 0, TL.total), g = seg(tt), c = camera(tt);
    map.jumpTo({ ...c, padding: { top: Math.round(innerHeight * (g.k === "fine" || g.k === "intro" ? .32 : .36)), bottom: Math.round(innerHeight * (g.k === "fine" || g.k === "intro" ? .22 : .14)), left: 0, right: 0 } });
    const s = g.k === "volo" ? lerp(g.s0, g.s1, ease(clamp((tt - g.a) / (g.b - g.a), 0, 1))) : g.k === "sosta" ? g.s : g.k === "fine" ? tot : 0;
    $("#v-km").textContent = km1(s) + " km"; $("#v-riemp").style.width = (tot ? s / tot * 100 : 0) + "%";
    const idx = g.k === "intro" ? 0 : g.k === "fine" ? D.stops.length - 1 : g.i; $("#v-tappa").textContent = g.k === "intro" ? `${D.stops.length} tappe` : g.k === "fine" ? "arrivo" : `${g.k === "volo" ? "verso la " : ""}tappa ${idx + 1} di ${D.stops.length}`;
    marc.forEach((m, i) => m.getElement().classList.toggle("att", g.k !== "intro" && g.k !== "fine" && i === idx));
    $(".v-tit").classList.toggle("on", g.k === "intro"); $(".v-fine").classList.toggle("on", g.k === "fine");
    const mostra = g.k === "sosta" && tt - g.a > .3 && g.b - tt > .3, sc = $(".v-scheda");
    if (mostra && ultimaSosta !== g.i) {
      ultimaSosta = g.i; const st = D.stops[g.i], cr = st.foto && CR[st.foto], im = sc.querySelector("img");
      sc.classList.toggle("senza-foto", !st.foto); sc.classList.toggle("idea", st.idea); if (st.foto) im.src = "volo/img/" + st.foto + ".jpg"; else im.removeAttribute("src");
      sc.querySelector(".v-nome").textContent = st.n; sc.querySelector(".v-desc").textContent = st.d; sc.querySelector(".v-cred").textContent = cr ? `Foto: ${(cr.autore || "Wikimedia Commons").slice(0, 34)}, ${cr.licenza}` : "";
      sc.classList.remove("cambia"); void sc.offsetWidth; sc.classList.add("cambia");
    }
    sc.classList.toggle("on", mostra); if (!mostra && g.k !== "sosta") ultimaSosta = -2;
    const p = Math.round(s / tot * 400); if (p !== ultimoGrad) { ultimoGrad = p; gradiente(s / tot); }
  }
  function gradiente(p) {
    if (!map || !map.getLayer("rotta")) return; p = clamp(p, .0005, .9995);
    map.setPaintProperty("rotta", "line-gradient", ["step", ["line-progress"], "#FFF4DE", p, "rgba(255,244,222,0)"]);
    map.setPaintProperty("rotta-alone", "line-gradient", ["step", ["line-progress"], "rgba(242,178,75,.95)", p, "rgba(242,178,75,0)"]);
  }
  function ciclo() {
    cancelAnimationFrame(raf);
    const f = ts => { if (!dlg || !dlg.open || !map) return; const dt = Math.min(.1, (ts - ultimo) / 1000); ultimo = ts; if (auto && !paused) { t += dt; if (t >= TL.total) { t = TL.total; paused = true; aggiornaBottoni(); } } disegna(); if (auto && !paused) raf = requestAnimationFrame(f); };
    ultimo = performance.now(); raf = requestAnimationFrame(f);
  }

  /* ---------- mappa ---------- */
  const poly = r => ({ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [r] } });
  function stile() {
    const fc = f => ({ type: "FeatureCollection", features: f });
    return { version: 8, light: { anchor: "viewport", color: "#FFF4DE", intensity: .5, position: [1.4, 205, 48] }, sources: {
      edi: { type: "geojson", data: fc(D.edi.map(b => ({ type: "Feature", properties: { h: b.h }, geometry: { type: "Polygon", coordinates: [b.ring] } }))) },
      verde: { type: "geojson", data: fc(D.verde.map(poly)) }, fiume: { type: "geojson", data: fc(D.fiume.map(poly)) },
      rotta: { type: "geojson", lineMetrics: true, data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: D.route } } } },
      layers: [
        { id: "terra", type: "background", paint: { "background-color": "#12304d" } },
        { id: "verde", type: "fill", source: "verde", paint: { "fill-color": "#134a41" } },
        { id: "fiume", type: "fill", source: "fiume", paint: { "fill-color": "#070e1c" } },
        { id: "rotta-base", type: "line", source: "rotta", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "rgba(242,178,75,.32)", "line-width": ["interpolate", ["exponential", 2], ["zoom"], 12, 1.5, 18, 8] } },
        { id: "edi", type: "fill-extrusion", source: "edi", paint: { "fill-extrusion-height": ["get", "h"], "fill-extrusion-base": 0, "fill-extrusion-opacity": .97, "fill-extrusion-vertical-gradient": true,
          "fill-extrusion-color": ["interpolate", ["linear"], ["get", "h"], 4, "#34608e", 18, "#4678a9", 45, "#6593c6", 90, "#8fb5de"] } },
        { id: "rotta-alone", type: "line", source: "rotta", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": ["interpolate", ["exponential", 2], ["zoom"], 12, 6, 18, 38], "line-blur": ["interpolate", ["exponential", 2], ["zoom"], 12, 4, 18, 22], "line-gradient": ["step", ["line-progress"], "rgba(242,178,75,.95)", .0005, "rgba(242,178,75,0)"] } },
        { id: "rotta", type: "line", source: "rotta", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": ["interpolate", ["exponential", 2], ["zoom"], 12, 2, 18, 11], "line-gradient": ["step", ["line-progress"], "#FFF4DE", .0005, "rgba(255,244,222,0)"] } }] };
  }
  async function creaMappa() {
    css("css-maplibre", "vendor/maplibre-gl.css");
    if (!window.maplibregl) await script("vendor/maplibre-gl-csp.js");
    maplibregl.setWorkerUrl(new URL("vendor/maplibre-gl-csp-worker.js", location.href).href);
    const xs = D.route.map(p => p[0]), ys = D.route.map(p => p[1]);
    map = new maplibregl.Map({ container: "v-mappa", style: stile(), center: pos(0), zoom: 14, pitch: 45, interactive: false, attributionControl: false, fadeDuration: 0, maxPitch: 80, renderWorldCopies: false, antialias: true });
    await new Promise((ok, no) => { map.once("load", ok); map.once("error", e => { if (!map.loaded()) no(e.error || e); }); });
    const cf = map.cameraForBounds([[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]], { padding: { top: Math.round(innerHeight * .32), bottom: Math.round(innerHeight * .22), left: 28, right: 28 }, bearing: brgAt(tot * .5), pitch: 48 });
    over = { center: [cf.center.lng ?? cf.center[0], cf.center.lat ?? cf.center[1]], zoom: cf.zoom - .15, pitch: 48, bearing: brgAt(tot * .5) };
    marc = D.stops.map((s, i) => { const el = document.createElement("div"); el.className = "v-pin" + (s.idea ? " idea" : ""); el.innerHTML = `<span>${i + 1}</span>`; return new maplibregl.Marker({ element: el, anchor: "bottom", offset: [0, -3] }).setLngLat(s.ll).addTo(map); });
  }
  function chiudiTutto() { cancelAnimationFrame(raf); raf = 0; marc.forEach(m => m.remove()); marc = []; if (map) { try { map.remove(); } catch { /* già chiusa */ } map = null; } if (dlg) { dlg.remove(); dlg = null; } D = null; document.documentElement.classList.remove("volo-aperto"); }
  function senzaMappa(msg) {
    const mp = $(".v-mappa"); if (mp) mp.hidden = true; [".v-scheda", ".v-tit", ".v-basso", ".v-vel"].forEach(s => { const e = $(s); if (e) e.hidden = true; });
    const ol = document.createElement("div"); ol.className = "v-lista";
    ol.innerHTML = `<p class="v-msg">${esc(msg)}</p><h2>${esc(D.data)}</h2><p>${esc(D.titolo)}</p>` + D.stops.map((s, i) => `<article>${s.foto ? `<img src="volo/img/${esc(s.foto)}.jpg" alt="" loading="lazy">` : `<div class="v-nofoto">${ic("pin", 30)}</div>`}<div><b>${i + 1}. ${esc(s.n)}</b><span>${esc(s.d)}</span></div></article>`).join("");
    dlg.append(ol);
  }

  const fase = m => { const e = dlg && dlg.querySelector(".v-carica"); if (e) e.textContent = m; (window.__voloT = window.__voloT || []).push([m, Math.round(performance.now())]); };
  async function apri(g) {
    g = +g; if (!TRIP.giorni[g]) return;
    auto = !calmo(); paused = false; t = 0; ultimaSosta = -2; ultimoGrad = -1;
    css("css-volo", "volo/volo.css"); creaDialog(); document.documentElement.classList.add("volo-aperto"); dlg.showModal();
    try {
      const [cr, fo] = await Promise.all([fetch("volo/crediti.json").then(r => r.json()).catch(() => ({})), fetch("volo/foto.json").then(r => r.json()).catch(() => [])]);
      CR = cr; FOTO = fo;
      const d = TRIP.giorni[g], stops = elencoTappe(g);
      if (stops.length < 2) { dlg.close(); toast("Servono almeno due tappe con un luogo per il percorso in volo."); return; }
      fase("Cerco la strada a piedi…"); await new Promise(r => setTimeout(r, 30));
      const route = await costruisciPercorso(stops); if (!dlg) return;
      fase("Costruisco la città…"); await new Promise(r => setTimeout(r, 30));
      let edi = [], box = null; try { await caricaEdifici(); ({ edi, box } = edificiLungo(route)); } catch { box = null; }
      const base = await caricaBase(), bx = box || [Math.min(...route.map(p => p[0])) - .004, Math.min(...route.map(p => p[1])) - .003, Math.max(...route.map(p => p[0])) + .004, Math.max(...route.map(p => p[1])) + .003];
      D = { data: d.data, titolo: d.titolo, stops, route, edi, verde: base.verde.filter(r => dentro(r, bx)), fiume: base.fiume.filter(r => dentro(r, bx)) };
      prepara(route); stops.forEach(s => { s.km = cum[s.ix] / 1000; }); costruisciTL(); riempi(); stops.forEach(s => { if (s.foto) { const i = new Image(); i.src = "volo/img/" + s.foto + ".jpg"; } });
    } catch (e) { if (dlg) dlg.close(); toast("Il percorso in volo non si carica: riprova con la rete."); return; }
    aggiornaBottoni();
    try { await creaMappa(); } catch { if (dlg) senzaMappa("Questo telefono non riesce a mostrare la mappa 3D. Ecco le tappe del percorso."); return; }
    if (!dlg) return;
    if (!auto) { t = TL.find(x => x.k === "sosta").a + .35; $(".v-chiudi").focus(); } else $("[data-v=gioca]").focus({ preventScroll: true });
    disegna(); gradiente(0); if (auto) ciclo();
  }
  return { apri };
})();
