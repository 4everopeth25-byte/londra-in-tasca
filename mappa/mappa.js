"use strict";
/* Mappa offline di Londra: scarico dei dati (una volta, con la rete), mappa vettoriale (MapLibre + PMTiles letto dalla memoria del telefono),
   posizione dal GPS, percorsi a piedi (grafo OpenStreetMap) e in metro (rete TfL). Dopo il download non serve nessun servizio esterno.
   Usa le funzioni di app.js (esc, render, azioni, toast, ic, mapsUrl, oggiIso, TRIP, g). */
const Mappa = (() => {
  const CFG = TRIP.mappa, CACHE = "dati-londra", BB = CFG.bbox, LONDRA = CFG.londra;
  const base = () => (/^https?:/.test(CFG.url) ? CFG.url : new URL(CFG.url, location.href).href);
  const url = f => base() + f.nome;
  const dir = () => location.origin + location.pathname.replace(/[^/]*$/, "");
  const MB = n => (n / 1e6).toFixed(0).replace(/^0$/, "1");
  let st = { fase: "controllo", pct: 0, mb: 0, errore: "" }, ctrl = null, map = null, caricandoMappa = null, G = null, MET = null, box = null;
  let pos = null, watch = 0, permesso = "sconosciuto", seg = [], giornoM = null, da = "gps", a = "", passeggino = true, piani = [], scelto = 0, destMappa = null, marcatori = [], marcDest = null, trovando = false;
  let ACQ = null, acqErr = false, WCL = null, wcErr = false, ultimoR = 0, LS = null, metroVisto = false, metroSuMappa = false, mt = { da: null, a: null, iso: null };
  const dentro = (b, la, lo) => lo >= b[0] && lo <= b[2] && la >= b[1] && la <= b[3];
  const hav = (la1, lo1, la2, lo2) => { const p = Math.PI / 180, x = (lo2 - lo1) * p * Math.cos((la1 + la2) / 2 * p), y = (la2 - la1) * p; return 6371000 * Math.hypot(x, y); };
  const km = m => (m >= 950 ? (m / 1000).toFixed(1).replace(".", ",") + " km" : Math.round(m / 10) * 10 + " m");
  const minuti = s => Math.max(1, Math.round(s / 60)) + " min";
  const aggiorna = () => { const e = document.getElementById("mappa-stato"), p = document.getElementById("mappa-pos"); if (e) e.innerHTML = cartaStato(); if (p) p.innerHTML = cartaPosizione(); };
  const luoghi = () => {
    const l = [{ id: "casa", nome: "Alloggio", ll: TRIP.alloggio.ll }];
    TRIP.giorni.forEach((d, i) => d.tappe.forEach((t, k) => { if (t.ll) l.push({ id: `${i}-${k}`, nome: `${t.nome}`, ll: t.casa ? TRIP.alloggio.ll : t.ll, giorno: i, ora: t.ora }); }));
    return l.filter(x => x.ll);
  };
  const luogo = id => (id === "mappa" ? destMappa : id === "gps" ? (pos && { nome: "La mia posizione", ll: [pos.lat, pos.lon] }) : luoghi().find(x => x.id === id));

  /* ---------- dati sul telefono ---------- */
  async function controlla() {
    try {
      if (!("caches" in window)) throw new Error("no");
      const c = await caches.open(CACHE), r = await Promise.all(CFG.file.map(f => c.match(url(f))));
      st = r.every(Boolean) ? { fase: "pronta" } : { fase: "assente" };
    } catch { st = { fase: "errore", errore: "Questo browser non può salvare la mappa sul telefono." }; }
    aggiorna();
  }
  async function scarica() {
    if (st.fase === "scarico") return;
    if (!navigator.onLine) { st = { fase: "errore", errore: "Serve la rete per scaricare la mappa: riprova con il Wi-Fi." }; aggiorna(); return; }
    st = { fase: "scarico", pct: 0, mb: 0 }; ctrl = new AbortController(); aggiorna();
    try {
      try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch { /* ok */ }
      const c = await caches.open(CACHE), tot = CFG.file.reduce((s, f) => s + f.byte, 0); let fatti = 0, ultimo = 0;
      for (const f of CFG.file) {
        const r = await fetch(url(f), { signal: ctrl.signal, cache: "no-store" }); if (!r.ok) throw new Error(`Scaricamento non riuscito (${r.status}).`);
        const rd = r.body.getReader(), parti = []; let n = 0;
        for (;;) {
          const { done, value } = await rd.read(); if (done) break;
          parti.push(value); n += value.length; fatti += value.length;
          if (Date.now() - ultimo > 250) { ultimo = Date.now(); st.pct = Math.min(99, Math.round(fatti / tot * 100)); st.mb = fatti / 1e6; aggiorna(); }
        }
        if (n !== f.byte) throw new Error("File incompleto: riprova.");
        await c.put(url(f), new Response(new Blob(parti), { headers: { "content-type": "application/octet-stream" } }));
      }
      st = { fase: "pronta" };
      try { localStorage.setItem("lit-mappa-ok", String(Date.now())); } catch { /* ok */ }
      if (typeof toast === "function") toast("Mappa di Londra scaricata: funziona anche senza rete.", () => { vsub = "mappa"; azioni.tab("viaggio"); });
    } catch (e) {
      st = e && e.name === "AbortError" ? { fase: "assente" } : { fase: "errore", errore: e && e.name === "QuotaExceededError" ? "Spazio insufficiente sul telefono: libera un po' di memoria e riprova." : ((e && e.message) || "Scaricamento non riuscito.") };
    }
    ctrl = null; aggiorna(); if (typeof render === "function" && tab === "viaggio" && vsub === "mappa") { render(); monta(); }
  }
  async function elimina() {
    if (!confirm("Togliere dal telefono la mappa e i percorsi offline? Si possono scaricare di nuovo.")) return;
    try { await caches.delete(CACHE); } catch { /* ok */ }
    G = null; if (map) { try { map.remove(); } catch { /* ok */ } map = null; caricandoMappa = null; if (box) box.replaceChildren(); }
    piani = []; st = { fase: "assente" }; try { localStorage.removeItem("lit-mappa-ok"); } catch { /* ok */ } render(); monta();
  }

  /* ---------- posizione ---------- */
  async function leggiPermesso() {
    try { const p = await navigator.permissions.query({ name: "geolocation" }); permesso = p.state; p.onchange = () => { permesso = p.state; aggiorna(); }; } catch { /* Safari: nessuna interrogazione */ }
    return permesso;
  }
  /* fontanelle d'acqua potabile (OpenStreetMap), dentro l'app per funzionare senza rete */
  async function caricaAcqua() {
    if (ACQ || acqErr) return;
    try { const j = await (await fetch("mappa/acqua.json")).json(); ACQ = Array.isArray(j[1]) ? j[1] : []; } catch { acqErr = true; }
    rinfresca(true);
  }
  function rinfresca(subito) { if (tab === "altro" && (sub === "acqua" || sub === "wc") && typeof libero === "function" && libero() && (subito || Date.now() - ultimoR > 8000)) { ultimoR = Date.now(); render(); } }
  async function caricaWc() {
    if (WCL || wcErr) return;
    try { const j = await (await fetch("mappa/wc.json")).json(); WCL = Array.isArray(j[1]) ? j[1] : []; } catch { wcErr = true; }
    rinfresca(true);
  }
  function wcHtml() {
    if (!WCL && !wcErr) { caricaWc(); return `<div class="scheda"><div class="desc" role="status">Carico i bagni pubblici…</div></div>`; }
    if (wcErr) return `<div class="scheda"><div class="msg avv" role="alert">I dati dei bagni non sono disponibili: riapri l'app con la rete.</div></div>`;
    const dentroLondra = pos && dentro(BB, pos.lat, pos.lon), rif = dentroLondra ? [pos.lat, pos.lon] : TRIP.alloggio.ll;
    const intro = !navigator.geolocation ? "Questo telefono non fornisce la posizione al browser: le distanze sono dall'alloggio."
      : permesso === "denied" ? "Il permesso per la posizione è negato: riattivalo nelle impostazioni del browser per questo sito. Le distanze sono dall'alloggio."
      : !pos ? (trovando ? "Cerco la posizione, può servire qualche secondo all'aperto…" : "Attiva la posizione per vedere i bagni più vicini a te. Finché non è attiva, le distanze sono dall'alloggio.")
      : !dentroLondra ? "Sei fuori dall'area della mappa di Londra: le distanze sono dall'alloggio."
      : `Posizione attiva, precisione circa ${km(pos.acc || 0)}.`;
    const v = WCL.map((p, i) => ({ p, i, d: hav(rif[0], rif[1], p[0], p[1]) })).filter(x => !(x.p[2] & 4)).sort((x, y) => x.d - y.d).slice(0, 8);
    const lista = v.map(x => `<li class="corsa"><div class="c-top"><b class="c-ora">${km(x.d)}</b><span class="c-da">circa ${aMinuti(x.d)} min a piedi</span>${x.p[2] & 1 ? `<span class="et">a pagamento</span>` : `<span class="et">gratis o non indicato</span>`}${x.p[2] & 2 ? `<span class="et">carrozzina</span>` : ""}</div><div class="desc">${esc(x.p[3] ? "Bagno pubblico, " + x.p[3] : "Bagno pubblico")}${x.p[4] ? `. Orari: ${esc(x.p[4])}` : ""}</div>
        <div class="riga"><button class="btn pri" data-az="m_wc" data-v="${x.i}">Portami lì<span class="vh"> al bagno a ${km(x.d)}</span></button><a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${x.p[0]},${x.p[1]}">${ic("pin", 18)}Google Maps<span class="vh">, si apre in una nuova scheda</span></a></div></li>`).join("");
    return `<div class="scheda"><div class="nome">Bagni pubblici più vicini<span class="et">${WCL.length} in zona</span></div><div class="desc" role="status">${esc(intro)} Funziona senza rete, il GPS anche (non sottoterra).</div>
      <div class="riga">${watch ? `<button class="btn" data-az="m_pos_off">Smetti di seguirmi</button>` : `<button class="btn pri" data-az="m_pos">Usa la mia posizione</button>`}<button class="btn" data-az="m_acqua_mappa">Vedi tutti sulla mappa</button></div></div>
      <ul class="corse">${lista}</ul>
      <p class="mute piccolo">Dati OpenStreetMap (ODbL, 23/11/2026): orari e gratuità non sono sempre indicati e possono essere cambiati. Il 25 e il 26 dicembre alcuni sono chiusi. Alternative: stazioni principali, grandi magazzini e musei aperti, bar e ristoranti (di solito per i clienti). Il percorso a piedi evita le scale.</p>`;
  }
  const aMinuti = d => Math.max(1, Math.round(d * 1.3 / 1.25 / 60));
  function vicineAcqua(rif, n) { return ACQ.map((p, i) => ({ p, i, d: hav(rif[0], rif[1], p[0], p[1]) })).filter(x => !(x.p[2] & 4)).sort((x, y) => x.d - y.d).slice(0, n); }
  function acquaHtml() {
    if (!ACQ && !acqErr) { caricaAcqua(); return `<div class="scheda"><div class="desc" role="status">Carico le fontanelle…</div></div>`; }
    if (acqErr) return `<div class="scheda"><div class="msg avv" role="alert">I dati delle fontanelle non sono disponibili: riapri l'app con la rete.</div></div>`;
    const dentroLondra = pos && dentro(BB, pos.lat, pos.lon), rif = dentroLondra ? [pos.lat, pos.lon] : TRIP.alloggio.ll;
    const intro = !navigator.geolocation ? "Questo telefono non fornisce la posizione al browser: le distanze sono dall'alloggio."
      : permesso === "denied" ? "Il permesso per la posizione è negato: riattivalo nelle impostazioni del browser per questo sito. Le distanze sono dall'alloggio."
      : !pos ? (trovando ? "Cerco la posizione, può servire qualche secondo all'aperto…" : "Attiva la posizione per vedere le fontanelle più vicine a te. Finché non è attiva, le distanze sono dall'alloggio.")
      : !dentroLondra ? "Sei fuori dall'area della mappa di Londra: le distanze sono dall'alloggio."
      : `Posizione attiva, precisione circa ${km(pos.acc || 0)}.`;
    const lista = vicineAcqua(rif, 6).map(x => { const nome = x.p[3] ? `Fontanella, ${x.p[3]}` : "Fontanella d'acqua";
      return `<li class="corsa"><div class="c-top"><b class="c-ora">${km(x.d)}</b><span class="c-da">circa ${aMinuti(x.d)} min a piedi</span>${x.p[2] & 1 ? `<span class="et">ricarica borracce</span>` : ""}${x.p[2] & 2 ? `<span class="et">stagionale</span>` : ""}</div><div class="desc">${esc(nome)}</div>
        <div class="riga"><button class="btn pri" data-az="m_acqua" data-v="${x.i}">Portami lì<span class="vh"> alla fontanella a ${km(x.d)}</span></button><a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${x.p[0]},${x.p[1]}">${ic("pin", 18)}Google Maps<span class="vh">, si apre in una nuova scheda</span></a></div></li>`; }).join("");
    return `<div class="scheda"><div class="nome">Fontanelle più vicine<span class="et">${ACQ.length} in zona</span></div><div class="desc" role="status">${esc(intro)} Funziona senza rete, il GPS anche (non sottoterra).</div>
      <div class="riga">${watch ? `<button class="btn" data-az="m_pos_off">Smetti di seguirmi</button>` : `<button class="btn pri" data-az="m_pos">Usa la mia posizione</button>`}<button class="btn" data-az="m_acqua_mappa">Vedi tutte sulla mappa</button></div></div>
      <ul class="corse">${lista}</ul>
      <p class="mute piccolo">Dati OpenStreetMap (ODbL, 23/11/2026). Una fontanella può essere spenta o chiusa: controlla che l'erogatore sia pulito. Il percorso a piedi evita le scale e usa la rete pedonale salvata nell'app.</p>`;
  }
  function seguiPosizione() {
    if (!navigator.geolocation) { permesso = "non-disponibile"; aggiorna(); return; }
    if (watch) return; trovando = true; aggiorna();
    watch = navigator.geolocation.watchPosition(p => {
      trovando = false; permesso = "granted"; pos = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, ts: p.timestamp }; disegnaMe(); aggiorna(); rinfresca(); aggiornaMetro();
      if (map && !map._centrato) { map._centrato = true; if (dentro(BB, pos.lat, pos.lon)) map.easeTo({ center: [pos.lon, pos.lat], zoom: Math.max(map.getZoom(), 15) }); }
      if (piani.length && da === "gps") controllaRotta();
    }, e => { trovando = false; watch = 0; permesso = e.code === 1 ? "denied" : permesso; pos = e.code === 1 ? null : pos; if (e.code !== 1) permesso = "errore"; aggiorna(); }, { enableHighAccuracy: true, maximumAge: 4000, timeout: 25000 });
  }
  function fermaPosizione() { if (watch) navigator.geolocation.clearWatch(watch); watch = 0; pos = null; disegnaMe(); aggiorna(); }
  function cerchio(lat, lon, r) { const o = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * 2 * Math.PI; o.push([lon + r * Math.sin(t) / (111320 * Math.cos(lat * Math.PI / 180)), lat + r * Math.cos(t) / 110540]); } return o; }
  function disegnaMe() {
    if (!map || !map.getSource("me")) return;
    map.getSource("me").setData({ type: "FeatureCollection", features: pos ? [{ type: "Feature", properties: { t: "punto" }, geometry: { type: "Point", coordinates: [pos.lon, pos.lat] } }, { type: "Feature", properties: { t: "precisione" }, geometry: { type: "Polygon", coordinates: [cerchio(pos.lat, pos.lon, Math.min(pos.acc || 30, 400))] } }] : [] });
  }
  /* all'apertura dell'app: se il permesso c'è già e si è a Londra senza dati, scarica da solo (su rete mobile prima chiede) */
  async function avvio() {
    await controlla(); if (st.fase !== "assente" || !navigator.onLine || !navigator.geolocation) return;
    try { if (localStorage.getItem("lit-mappa-no-auto")) return; } catch { /* ok */ }
    if ((await leggiPermesso()) !== "granted") return;
    navigator.geolocation.getCurrentPosition(p => {
      if (!dentro(LONDRA, p.coords.latitude, p.coords.longitude) || st.fase !== "assente") return;
      const c = navigator.connection; if (c && c.saveData) return;
      if (c && c.type === "cellular" && typeof toast === "function") toast(`Sei a Londra senza la mappa offline. Scaricare ${MB(CFG.file.reduce((s, f) => s + f.byte, 0))} MB con la rete mobile?`, scarica);
      else scarica();
    }, () => {}, { enableHighAccuracy: false, maximumAge: 600000, timeout: 8000 });
  }

  /* ---------- mappa ---------- */
  const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Libreria non caricata: " + src)); document.head.append(s); });
  async function iniziaMappa() {
    if (map || caricandoMappa) return caricandoMappa;
    caricandoMappa = (async () => {
      if (!document.getElementById("css-maplibre")) { const l = document.createElement("link"); l.id = "css-maplibre"; l.rel = "stylesheet"; l.href = "vendor/maplibre-gl.css"; document.head.append(l); }
      if (!window.maplibregl) await script("vendor/maplibre-gl-csp.js");
      if (!window.pmtiles) await script("vendor/pmtiles.js");
      maplibregl.setWorkerUrl(new URL("vendor/maplibre-gl-csp-worker.js", location.href).href);
      const blob = await (await (await caches.open(CACHE)).match(url(CFG.file[0]))).blob();
      const sorgente = { getKey: () => "londra", getBytes: async (o, l) => ({ data: await blob.slice(o, o + l).arrayBuffer() }) };
      const proto = new pmtiles.Protocol(); maplibregl.addProtocol("pmtiles", proto.tile); proto.add(new pmtiles.PMTiles(sorgente));
      await caricaAcqua(); await caricaWc();
      const stile = await (await fetch("mappa/stile.json")).json(); stile.glyphs = dir() + "mappa/fonts/{fontstack}/{range}.pbf";
      map = new maplibregl.Map({ container: box, style: stile, center: [-0.1276, 51.5072], zoom: 12, minZoom: 9.5, maxZoom: 18.5, maxBounds: [[BB[0] - 0.08, BB[1] - 0.06], [BB[2] + 0.08, BB[3] + 0.06]], dragRotate: false, pitchWithRotate: false, attributionControl: { compact: true }, fadeDuration: 0 });
      map.touchZoomRotate.disableRotation(); map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      map.on("load", () => {
        map.addSource("rotta", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        map.addLayer({ id: "rotta-bordo", type: "line", source: "rotta", paint: { "line-color": "#fff", "line-width": 9, "line-opacity": .9 }, layout: { "line-cap": "round", "line-join": "round" } });
        map.addLayer({ id: "rotta", type: "line", source: "rotta", paint: { "line-color": ["get", "colore"], "line-width": 5 }, layout: { "line-cap": "round", "line-join": "round" } });
        map.addSource("me", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        map.addLayer({ id: "me-prec", type: "fill", source: "me", filter: ["==", ["get", "t"], "precisione"], paint: { "fill-color": "#1a73e8", "fill-opacity": .15 } });
        map.addLayer({ id: "me-bordo", type: "circle", source: "me", filter: ["==", ["get", "t"], "punto"], paint: { "circle-radius": 11, "circle-color": "#fff" } });
        map.addLayer({ id: "me", type: "circle", source: "me", filter: ["==", ["get", "t"], "punto"], paint: { "circle-radius": 7.5, "circle-color": "#1a73e8" } });
        map.addSource("acqua", { type: "geojson", data: { type: "FeatureCollection", features: (ACQ || []).map(q => ({ type: "Feature", properties: { n: q[3], f: q[2] }, geometry: { type: "Point", coordinates: [q[1], q[0]] } })) } });
        map.addLayer({ id: "acqua", type: "circle", source: "acqua", minzoom: 12.5, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 12.5, 4, 16, 8], "circle-color": ["case", [">=", ["%", ["floor", ["/", ["get", "f"], 4]], 2], 1], "#9aa7b4", "#1fa2e6"], "circle-stroke-color": "#fff", "circle-stroke-width": 2 } });
        map.addSource("wc", { type: "geojson", data: { type: "FeatureCollection", features: (WCL || []).filter(q => !(q[2] & 4)).map(q => ({ type: "Feature", properties: { n: q[3] }, geometry: { type: "Point", coordinates: [q[1], q[0]] } })) } });
        map.addLayer({ id: "wc", type: "circle", source: "wc", minzoom: 13.5, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 13.5, 4, 16, 8], "circle-color": "#b5651d", "circle-stroke-color": "#fff", "circle-stroke-width": 2 } });
        caricaMetro().then(disegnaMetro).catch(() => {});
        disegnaMe(); segnaposti(); if (piani[scelto]) disegnaRotta(piani[scelto]);
      });
      map.on("click", e => { const ls = ["metro-staz", "acqua", "wc"].filter(l => map.getLayer(l)), fa = ls.length ? map.queryRenderedFeatures(e.point, { layers: ls })[0] : null; destMappa = fa ? { nome: fa.layer.id === "metro-staz" ? "Stazione " + fa.properties.n : fa.layer.id === "wc" ? "Bagno pubblico" + (fa.properties.n ? ", " + fa.properties.n : "") : "Fontanella d'acqua" + (fa.properties.n ? ", " + fa.properties.n : ""), ll: [fa.geometry.coordinates[1], fa.geometry.coordinates[0]] } : { nome: "Punto scelto sulla mappa", ll: [e.lngLat.lat, e.lngLat.lng] }; a = "mappa"; disegnaDest(); render(); monta(); });
    })();
    try { await caricandoMappa; } catch (e) { caricandoMappa = null; st = { fase: "errore", errore: "Mappa non avviata: " + e.message }; aggiorna(); }
  }
  function segnaposti() {
    if (!map || !window.maplibregl) return; marcatori.forEach(m => m.remove()); marcatori = [];
    const gi = giornoM === null ? g : giornoM, d = TRIP.giorni[gi]; let n = 0;
    d.tappe.forEach(t => { if (!t.ll) return; n++; const el = document.createElement("button"); el.className = "pin-tappa"; el.type = "button"; el.textContent = n; el.setAttribute("aria-label", `${t.nome}, ${t.ora || ""}`);
      el.onclick = ev => { ev.stopPropagation(); a = `${gi}-${d.tappe.indexOf(t)}`; render(); monta(); };
      marcatori.push(new maplibregl.Marker({ element: el }).setLngLat([t.ll[1], t.ll[0]]).addTo(map)); });
  }
  function disegnaDest() {
    if (!map || !window.maplibregl) return; if (marcDest) { marcDest.remove(); marcDest = null; }
    const l = luogo(a); if (!l || !l.ll) return; const el = document.createElement("div"); el.className = "pin-meta"; marcDest = new maplibregl.Marker({ element: el }).setLngLat([l.ll[1], l.ll[0]]).addTo(map);
  }
  function monta() {
    const s = document.getElementById("mappa-segnaposto"); if (!s) return;
    if (!box) { box = document.createElement("div"); box.id = "mappa-box"; box.className = "mappa-box"; }
    s.appendChild(box);
    if (st.fase === "controllo") controlla();
    if (st.fase === "pronta") { if (!map) iniziaMappa().then(() => { if (map) { map.resize(); segnaposti(); disegnaDest(); } }); else { map.resize(); segnaposti(); disegnaDest(); } }
    aggiorna();
  }

  /* ---------- metro: linee e stazioni sulla mappa, stazione vicina, tratte del giorno ---------- */
  const lineeStaz = () => { if (!LS) { LS = MET.s.map(() => new Set()); MET.e.forEach(e => { LS[e[0]].add(e[2]); LS[e[1]].add(e[2]); }); } return LS; };
  const nomiLinee = i => [...lineeStaz()[i]].map(l => MET.l[l][1]).join(", ");
  const vicineMetro = (rif, n) => MET.s.map((s, i) => ({ s, i, d: hav(rif[0], rif[1], s[1], s[2]) })).sort((x, y) => x.d - y.d).slice(0, n);
  function disegnaMetro() {
    if (!map || !MET || map.getSource("metro-l")) return;
    const at = lineeAttive();
    map.addSource("metro-l", { type: "geojson", data: { type: "FeatureCollection", features: MET.e.map(e => ({ type: "Feature", properties: { c: at && at[e[2]] ? MET.l[e[2]][2] : (at ? MET.l[e[2]][2] : "#7d8794"), on: !!(at && at[e[2]]) }, geometry: { type: "LineString", coordinates: [[MET.s[e[0]][2], MET.s[e[0]][1]], [MET.s[e[1]][2], MET.s[e[1]][1]]] } })) } });
    map.addSource("metro-s", { type: "geojson", data: { type: "FeatureCollection", features: MET.s.map(s => ({ type: "Feature", properties: { n: s[0] }, geometry: { type: "Point", coordinates: [s[2], s[1]] } })) } });
    map.addLayer({ id: "metro-linee", type: "line", source: "metro-l", paint: { "line-color": ["get", "c"], "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2, 15, 4], "line-opacity": ["case", ["get", "on"], 0.9, 0.35], "line-dasharray": [1, 0] }, layout: { visibility: metroSuMappa ? "visible" : "none" } }, map.getLayer("acqua") ? "acqua" : undefined);
    map.addLayer({ id: "metro-staz", type: "circle", source: "metro-s", minzoom: 11, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 2.5, 16, 7], "circle-color": "#fff", "circle-stroke-color": "#12304f", "circle-stroke-width": 1.5 }, layout: { visibility: metroSuMappa ? "visible" : "none" } }, map.getLayer("acqua") ? "acqua" : undefined);
  }
  function metroVicineHtml(n = 3) {
    if (!MET) return "";
    const inL = pos && dentro(BB, pos.lat, pos.lon), rif = inL ? [pos.lat, pos.lon] : TRIP.alloggio.ll;
    const intro = inL ? "Stazioni più vicine a te:" : pos ? "Sei fuori dall'area di Londra: stazioni vicine all'alloggio." : "Stazioni vicine all'alloggio. Con «Usa la mia posizione» vedi quelle vicine a te.";
    return `<div class="desc" role="status">${esc(intro)}</div><ul class="corse">${vicineMetro(rif, n).map(x => `<li class="corsa"><div class="c-top"><b class="c-ora">${esc(x.s[0])}</b><span class="c-da">${km(x.d)}, circa ${aMinuti(x.d)} min a piedi</span></div><div class="desc">${esc(nomiLinee(x.i))}</div><div class="riga"><button class="btn pri" data-az="m_metro" data-v="${x.i}">Portami lì<span class="vh"> alla stazione ${esc(x.s[0])}</span></button></div></li>`).join("")}</ul>`;
  }
  function aggiornaMetro() { document.querySelectorAll("#metro-vicine").forEach(e => { e.innerHTML = metroVicineHtml(+e.dataset.n || 3); }); }
  /* scheda compatta «Metro» per un giorno: stazione vicina e fermate delle tratte; i dettagli stanno nella pagina Metro */
  function metroHtml(d, gi, solo) {
    if (!MET) { caricaMetro().then(() => { if (!metroVisto) { metroVisto = true; render(); } }).catch(() => {}); return ""; }
    const nota = d.iso === "2026-12-25" ? "Il 25 dicembre la metro non circola." : d.iso === "2026-12-26" ? "Il 26 dicembre orario ridotto, Elizabeth line ferma." : "";
    const tratte = d.tappe.map((t, k) => ({ t, k })).filter(x => x.t.ll && x.t.mezzo === "transit" && (!solo || solo.includes(x.k)));
    return `<div class="scheda metro-card"><div class="nome">Metro<span class="et">fermate precise</span></div>${nota ? `<div class="desc">${esc(nota)}</div>` : ""}
      <div id="metro-vicine" data-n="1">${metroVicineHtml(1)}</div>
      <div class="riga">${tratte.map(x => `<button class="btn pri" data-az="m_mt_tratta" data-v="${gi}:${x.k}">Fermate: ${esc(x.t.nome.replace(/^(Metro|Piccadilly line|Central line|Northern line|Circle line|Jubilee line|Elizabeth line|Victoria line)\s*(per|da)?\s*/i, "") || x.t.nome)}<span class="vh"> con tutte le fermate</span></button>`).join("")}<button class="btn" data-az="vai" data-v="altro:metro">Pagina Metro</button></div></div>`;
  }
  /* ---------- pagina Metro: stazioni, tratto e fermate una per una ---------- */
  const stazVicina = (ll, max = 700) => { let b = -1, bd = Infinity; MET.s.forEach((s, i) => { const d = hav(ll[0], ll[1], s[1], s[2]); if (d < bd) { bd = d; b = i; } }); return bd <= max ? b : -1; };
  function stazioniTappe() {
    const v = new Map();
    TRIP.giorni.forEach(d => d.tappe.forEach(t => { if (t.ll && t.mezzo === "transit") { const i = stazVicina(t.ll, 200); if (i >= 0 && !v.has(i)) v.set(i, `${d.breve}: ${MET.s[i][0]}`); } }));
    return v;
  }
  function direzione(l, da, verso) {
    const vic = x => { const o = new Set(); MET.e.forEach(e => { if (e[2] !== l) return; if (e[0] === x) o.add(e[1]); if (e[1] === x) o.add(e[0]); }); return o; };
    let prec = da, cur = verso;
    for (let k = 0; k < 80; k++) { const n = [...vic(cur)].filter(y => y !== prec); if (n.length === 0) return MET.s[cur][0]; if (n.length > 1) return ""; prec = cur; cur = n[0]; }
    return "";
  }
  /* ---------- schema della metro in SVG: funziona offline, si sposta e si ingrandisce, si tocca per scegliere le stazioni ---------- */
  let SCH = null, mtView = null, mtLinea = null;
  const schema = () => {
    if (SCH) return SCH;
    const lat0 = 51.5, kx = Math.cos(lat0 * Math.PI / 180); let mnLo = 9, mxLa = -9, mxX = 0;
    MET.s.forEach(s => { if (s[2] < mnLo) mnLo = s[2]; if (s[1] > mxLa) mxLa = s[1]; });
    MET.s.forEach(s => { const x = (s[2] - mnLo) * kx; if (x > mxX) mxX = x; });
    const sc = 1000 / mxX, pt = MET.s.map(s => [(s[2] - mnLo) * kx * sc, (mxLa - s[1]) * sc]);
    let mxY = 0; pt.forEach(p => { if (p[1] > mxY) mxY = p[1]; });
    SCH = { pt, H: mxY, off: (1250 - mxY) / 2, mnLo, mxLa, sc, kx }; return SCH;
  };
  const schemaY = () => schema().off;
  function schemaVista() {
    const S = schema();
    if (!mtView) { const c = mt.da != null ? S.pt[mt.da] : stazVicina(TRIP.alloggio.ll, 5000) >= 0 ? S.pt[stazVicina(TRIP.alloggio.ll, 5000)] : [500, 300]; mtView = { x: c[0] - 130, y: c[1] + S.off - 162, w: 260 }; }
    return mtView;
  }
  const zClasse = w => (1000 / w >= 4.5 ? "z3" : 1000 / w >= 2.2 ? "z2" : "z1");
  function schemaHtml(leg, attive) {
    const S = schema(), v = schemaVista(), oy = S.off, nl = MET.l.length;
    const inRotta = new Set(), eRotta = new Set();
    if (leg && leg.tratti) leg.tratti.forEach(tr => tr.stazioni.forEach((si, k) => { inRotta.add(si); if (k) eRotta.add(tr.l + ":" + Math.min(si, tr.stazioni[k - 1]) + ":" + Math.max(si, tr.stazioni[k - 1])); }));
    const dim = leg && leg.tratti ? 0.18 : mtLinea != null ? 0.14 : 1;
    const colore = li => (/^#0{3}(0{3})?$/.test(li[2]) ? "#6b7280" : li[2]);
    const casing = MET.e.filter(e => eRotta.has(e[2] + ":" + Math.min(e[0], e[1]) + ":" + Math.max(e[0], e[1]))).map(e => { const a = S.pt[e[0]], b = S.pt[e[1]]; return `<line x1="${a[0].toFixed(1)}" y1="${(a[1] + oy).toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${(b[1] + oy).toFixed(1)}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`; });
    const arcs = MET.e.map(e => {
      const a = S.pt[e[0]], b = S.pt[e[1]], li = MET.l[e[2]], on = !!(attive && attive[e[2]]), inR = eRotta.has(e[2] + ":" + Math.min(e[0], e[1]) + ":" + Math.max(e[0], e[1]));
      const op = leg && leg.tratti ? (inR ? 1 : dim) : mtLinea != null ? (mtLinea === e[2] ? 1 : dim) : (on ? 1 : 0.3);
      return `<line x1="${a[0].toFixed(1)}" y1="${(a[1] + oy).toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${(b[1] + oy).toFixed(1)}" stroke="${colore(li)}" stroke-width="${inR ? 5 : li[3] === "tube" ? 3.8 : 2.8}" stroke-linecap="round" opacity="${op}"${!on ? ` stroke-dasharray="3 3"` : ""}/>`;
    });
    const st = MET.s.map((s, i) => {
      const p = S.pt[i], n = lineeStaz()[i].size, sel = i === mt.da || i === mt.a, r = sel ? 6.5 : n > 1 ? 4.6 : 3.2, inR = inRotta.has(i);
      const op = leg && leg.tratti ? (inR ? 1 : dim) : 1;
      return `<circle cx="${p[0].toFixed(1)}" cy="${(p[1] + oy).toFixed(1)}" r="${r}" fill="${i === mt.da ? "#2ea44f" : i === mt.a ? "#e5484d" : "#fff"}" stroke="#12304f" stroke-width="${sel ? 2 : 1}" opacity="${op}"/>`;
    });
    const nomi = MET.s.map((s, i) => {
      const p = S.pt[i], n = lineeStaz()[i].size, sel = i === mt.da || i === mt.a, inR = inRotta.has(i);
      const cl = sel ? "sel" : inR ? "rot" : n > 1 ? "ch" : "";
      return `<text x="${(p[0] + 5).toFixed(1)}" y="${(p[1] + oy + 2.6).toFixed(1)}" class="n ${cl}">${esc(s[0])}</text>`;
    });
    let extra = "";
    const al = TRIP.alloggio.ll, proj = (la, lo) => [(lo - S.mnLo) * S.kx * S.sc, (S.mxLa - la) * S.sc + oy];
    const pa = proj(al[0], al[1]); extra += `<g class="casa"><rect x="${(pa[0] - 4).toFixed(1)}" y="${(pa[1] - 4).toFixed(1)}" width="8" height="8" rx="2" fill="#f2a516" stroke="#fff" stroke-width="1.2"/><text x="${(pa[0] + 7).toFixed(1)}" y="${(pa[1] + 3).toFixed(1)}" class="n ch">Alloggio</text></g>`;
    if (pos && dentro(BB, pos.lat, pos.lon)) { const pg = proj(pos.lat, pos.lon); extra += `<circle cx="${pg[0].toFixed(1)}" cy="${pg[1].toFixed(1)}" r="5" fill="#1a73e8" stroke="#fff" stroke-width="2"/>`; }
    const leggenda = MET.l.map((l, i) => `<button type="button" class="mt-pill${mtLinea === i ? " on" : ""}${!attive || !attive[i] ? " off" : ""}" style="--lin:${colore(l)}" data-az="m_mt_linea" data-v="${i}" aria-pressed="${mtLinea === i}">${esc(l[1])}</button>`).join("");
    const sel = (i, lab) => i != null ? `<span class="mt-sel"><b>${lab}</b> ${esc(MET.s[i][0])}</span>` : `<span class="mt-sel vuota"><b>${lab}</b> tocca una stazione</span>`;
    return `<div class="scheda mt-schema"><div class="nome">Mappa della metro<span class="et">offline</span></div>
      <div class="desc">Trascina per spostarti, pizzica o usa + e − per ingrandire. Tocca una stazione: la prima è la partenza, la seconda l'arrivo, la terza riparte da capo. I nomi compaiono ingrandendo. Quadrato giallo: alloggio${pos && dentro(BB, pos.lat, pos.lon) ? ", punto blu: tu" : ""}.</div>
      <div class="mt-scelte">${sel(mt.da, "Da")}${sel(mt.a, "A")}</div>
      <div class="mt-cornice"><svg class="mt-svg ${zClasse(v.w)}" id="mt-svg" viewBox="${v.x.toFixed(1)} ${v.y.toFixed(1)} ${v.w.toFixed(1)} ${(v.w * 1.25).toFixed(1)}" role="img" aria-label="Schema della metro di Londra, ingrandibile e toccabile"><g>${casing.join("")}${arcs.join("")}</g><g>${st.join("")}</g><g class="nomi">${nomi.join("")}</g>${extra}</svg>
        <div class="mt-zoom"><button type="button" class="btn" data-az="m_mt_zoom" data-v="in" aria-label="Ingrandisci">+</button><button type="button" class="btn" data-az="m_mt_zoom" data-v="out" aria-label="Riduci">−</button><button type="button" class="btn" data-az="m_mt_zoom" data-v="casa" aria-label="Torna all'alloggio">Casa</button></div></div>
      <div class="mt-legenda" role="group" aria-label="Linee: tocca per evidenziarne una">${leggenda}</div></div>`;
  }
  /* gesti sullo schema: un dito sposta, due dita ingrandiscono, un tocco seleziona la stazione più vicina */
  (function gestiSchema() {
    const pts = new Map(); let mosso = 0, ultimaDist = 0;
    const el = () => document.getElementById("mt-svg");
    const applica = () => { const s = el(); if (!s || !mtView) return; s.setAttribute("viewBox", `${mtView.x.toFixed(1)} ${mtView.y.toFixed(1)} ${mtView.w.toFixed(1)} ${(mtView.w * 1.25).toFixed(1)}`); s.setAttribute("class", "mt-svg " + zClasse(mtView.w)); };
    const zoomA = (f, cx, cy) => { const w = Math.min(1100, Math.max(40, mtView.w * f)), k = w / mtView.w; mtView = { x: cx - (cx - mtView.x) * k, y: cy - (cy - mtView.y) * k, w }; applica(); };
    const aSvg = (s, px, py) => { const r = s.getBoundingClientRect(); return [mtView.x + (px - r.left) / r.width * mtView.w, mtView.y + (py - r.top) / r.height * (mtView.w * 1.25)]; };
    document.addEventListener("pointerdown", e => { const s = e.target.closest && e.target.closest("#mt-svg"); if (!s) return; pts.set(e.pointerId, [e.clientX, e.clientY]); mosso = 0; ultimaDist = 0; try { s.setPointerCapture(e.pointerId); } catch { /* ok */ } });
    document.addEventListener("pointermove", e => {
      const s = el(); if (!s || !pts.has(e.pointerId) || !mtView) return; const prec = pts.get(e.pointerId), r = s.getBoundingClientRect(); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { const dx = e.clientX - prec[0], dy = e.clientY - prec[1]; mosso += Math.abs(dx) + Math.abs(dy); mtView.x -= dx / r.width * mtView.w; mtView.y -= dy / r.height * (mtView.w * 1.25); applica(); }
      else if (pts.size === 2) { const [p, q] = [...pts.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); mosso += 20; if (ultimaDist) { const c = aSvg(s, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); zoomA(ultimaDist / d, c[0], c[1]); } ultimaDist = d; }
    });
    const fine = e => {
      const s = el(); if (!pts.has(e.pointerId)) return; const era = pts.size; pts.delete(e.pointerId); ultimaDist = 0;
      if (!s || era !== 1 || mosso > 8 || e.type === "pointercancel") return;
      const c = aSvg(s, e.clientX, e.clientY), S = schema(), r = s.getBoundingClientRect(), tol = 16 / r.width * mtView.w; let b = -1, bd = Infinity;
      S.pt.forEach((p, i) => { const d = Math.hypot(p[0] - c[0], p[1] + S.off - c[1]); if (d < bd) { bd = d; b = i; } });
      if (b >= 0 && bd <= tol) { if (mt.da == null || (mt.da != null && mt.a != null)) mt = { da: b, a: null, iso: mt.iso }; else if (b !== mt.da) mt.a = b; const y = scrollY; render(); scrollTo(0, y); }
    };
    document.addEventListener("pointerup", fine); document.addEventListener("pointercancel", fine);
    document.addEventListener("wheel", e => { const s = e.target.closest && e.target.closest("#mt-svg"); if (!s || !mtView) return; e.preventDefault(); const c = aSvg(s, e.clientX, e.clientY); zoomA(e.deltaY > 0 ? 1.2 : 1 / 1.2, c[0], c[1]); }, { passive: false });
    azioni.m_mt_zoom = v => { if (!mtView) return; const c = [mtView.x + mtView.w / 2, mtView.y + mtView.w * 0.625]; if (v === "casa") { const i = stazVicina(TRIP.alloggio.ll, 5000), p = i >= 0 ? schema().pt[i] : [500, 300]; mtView = { x: p[0] - 130, y: p[1] + schemaY() - 162, w: 260 }; applica(); } else zoomA(v === "in" ? 1 / 1.5 : 1.5, c[0], c[1]); };
    azioni.m_mt_linea = v => { mtLinea = mtLinea === +v ? null : +v; const y = scrollY; render(); scrollTo(0, y); };
  })();
  function metroPagina() {
    if (!MET) { caricaMetro().then(() => render()).catch(() => {}); return `<div class="scheda"><div class="desc" role="status">Carico la metro…</div></div>`; }
    const inL = pos && dentro(BB, pos.lat, pos.lon), rif = inL ? [pos.lat, pos.lon] : TRIP.alloggio.ll;
    const vicine = vicineMetro(rif, 5).map(x => x.i), tap = stazioniTappe();
    if (mt.da == null) mt.da = vicine[0];
    const opt = (sel, vuota) => `${vuota ? `<option value="">Scegli la stazione</option>` : ""}<optgroup label="${inL ? "Vicine a te" : "Vicine all'alloggio"}">${vicine.map(i => `<option value="${i}"${sel === i ? " selected" : ""}>${esc(MET.s[i][0])}</option>`).join("")}</optgroup><optgroup label="Nei tuoi itinerari">${[...tap].map(([i, n]) => `<option value="${i}"${sel === i ? " selected" : ""}>${esc(n)}</option>`).join("")}</optgroup><optgroup label="Tutte, in ordine alfabetico">${MET.s.map((s, i) => [s[0], i]).sort((x, y) => x[0].localeCompare(y[0])).map(([n, i]) => `<option value="${i}"${sel === i ? " selected" : ""}>${esc(n)}</option>`).join("")}</optgroup>`;
    const attive = lineeAttive(mt.iso || oggiIso());
    let ris = "", legS = null;
    if (mt.a != null && mt.a !== "" && mt.da != null) {
      if (mt.da === mt.a) ris = `<div class="msg avv" role="alert">Partenza e arrivo sono la stessa stazione.</div>`;
      else if (!attive) ris = `<div class="msg avv" role="alert">Il 25 dicembre la metro non circola: niente corse.</div>`;
      else {
        const leg = legMetro(dijkstraMetro(mt.da, attive), mt.a);
        legS = leg;
        if (!leg || !leg.tratti.length) ris = `<div class="msg avv" role="alert">Nessun collegamento trovato con le linee in servizio${mt.iso === "2026-12-26" ? " (il 26 la Elizabeth line è ferma)" : ""}.</div>`;
        else {
          const tot = leg.tratti.reduce((n, t) => n + t.stazioni.length - 1, 0);
          ris = `<div class="scheda acceso"><div class="nome">${esc(MET.s[mt.da][0])} → ${esc(MET.s[mt.a][0])}<span class="et">circa ${minuti(leg.sec)}</span></div>
            <div class="desc">${tot} ${tot === 1 ? "fermata" : "fermate"} in totale${leg.tratti.length > 1 ? `, ${leg.tratti.length - 1} ${leg.tratti.length === 2 ? "cambio" : "cambi"}` : ", nessun cambio"}. Tempo con attesa media, ${mt.iso === "2026-12-26" ? "26/12 con orario ridotto" : "orari medi"}.</div></div>` +
            leg.tratti.map((tr, i) => { const li = MET.l[tr.l], dir = tr.stazioni[1] != null ? MET.s[tr.stazioni[1]][0] : "", n = tr.stazioni.length - 1, ult = tr.stazioni.length - 1;
              return `${i ? `<div class="mt-cambio">Cambio a ${esc(MET.s[tr.stazioni[0]][0])}: scendi e segui le indicazioni per la ${esc(li[1])} (circa 3 minuti)</div>` : ""}
              <div class="scheda mt-tratto" style="--lin:${li[2]}"><div class="mt-testa"><span class="mt-linea">${esc(li[1])}</span>${dir ? `<span class="mt-dir">prima fermata: ${esc(dir)}</span>` : ""}<span class="mt-n">${n} ${n === 1 ? "fermata" : "fermate"}</span></div>
              <ol class="mt-fermate">${tr.stazioni.map((si, k) => { const alt = [...lineeStaz()[si]].filter(x => x !== tr.l).map(x => MET.l[x][1]); const cap = k === 0 || k === ult;
                return `<li${cap ? ` class="cap"` : ""}><b>${esc(MET.s[si][0])}</b>${k === 0 ? `<small>Sali qui</small>` : k === ult ? `<small>Scendi qui</small>` : ""}${!cap && alt.length ? `<small class="alt">Cambio con: ${esc(alt.join(", "))}</small>` : ""}</li>`; }).join("")}</ol></div>`; }).join("") +
            `<p class="mute piccolo">Con Oyster o contactless: tocca all'ingresso e all'uscita con la stessa carta. Per la direzione guarda il tabellone sul binario: cerca la banchina da cui la prossima fermata è quella indicata sopra. Con il passeggino cerca gli ascensori (cartello «step-free»).</p>
            <div class="riga"><button class="btn pri" data-az="m_metro" data-v="${mt.da}">A piedi alla stazione ${esc(MET.s[mt.da][0])}<span class="vh"> con il GPS</span></button><button class="btn" data-az="m_metro" data-v="${mt.a}">A piedi alla stazione di arrivo</button></div>`;
        }
      }
    } else ris = `<div class="desc">Scegli le due stazioni: ti mostro la linea, la direzione e tutte le fermate una per una.</div>`;
    return schemaHtml(legS, attive) + `<div class="scheda"><div class="nome">Il tuo tragitto in metro</div>${mt.iso ? `<div class="desc">Calcolato per il ${esc(mt.iso.slice(8))}/12. <button class="btn" data-az="m_mt_reset">Ripristina</button></div>` : ""}
      <label class="mute" for="mt-da">Da</label><select id="mt-da" data-chg="m_mt_da">${opt(mt.da, false)}</select>
      <label class="mute" for="mt-a">A</label><select id="mt-a" data-chg="m_mt_a">${opt(mt.a, true)}</select>
      <div class="riga"><button class="btn" data-az="m_mt_inverti">Inverti</button>${watch ? "" : `<button class="btn" data-az="m_pos">Usa la mia posizione</button>`}</div></div>
    ${ris}
    <div class="scheda"><div class="nome">Stazioni vicine</div><div id="metro-vicine" data-n="3">${metroVicineHtml(3)}</div></div>
    <div class="scheda"><div class="nome">Metro sulla mappa</div><div class="desc">Le linee e le stazioni sono nascoste di default per non confondere. Puoi mostrarle nella mappa.</div><div class="riga"><button class="btn" data-az="m_metro_layer">${metroSuMappa ? "Nascondi" : "Mostra"} linee e stazioni</button><button class="btn" data-az="m_metro_mappa">Apri la mappa</button></div></div>`;
  }
  const vaiMappa = () => { tab = "viaggio"; vsub = "mappa"; msg = ""; scrollTo(0, 0); render(); };

  /* ---------- percorso a piedi ---------- */
  const FATT = [0.95, 1.0, 1.05, 1.15, 1.1], VEL = 1.25;
  async function caricaGrafo() {
    if (G) return G;
    /* rete pedonale: prima quella scaricata con la mappa; altrimenti la copia della zona centrale che accompagna il percorso in volo */
    let r = await (await caches.open(CACHE)).match(url(CFG.file[1]));
    if (!r) { r = await fetch("volo/pedonale.bin.gz"); if (!r.ok) throw new Error("Dati del percorso non presenti: scarica la mappa."); }
    const gz = await r.arrayBuffer(), mg = new Uint8Array(gz, 0, 2);
    const buf = (mg[0] === 0x1f && mg[1] === 0x8b) ? await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : gz, dv = new DataView(buf);
    if (String.fromCharCode(...new Uint8Array(buf, 0, 4)) !== "LPG1") throw new Error("Dati del percorso non validi.");
    const [n, m, np, nn, nb] = [4, 8, 12, 16, 20].map(o => dv.getUint32(o, true)); let o = 24;
    const prendi = (T, c) => { const b = T.BYTES_PER_ELEMENT * c, x = new T(buf.slice(o, o + b)); o += b; return x; };
    const lat = prendi(Int32Array, n), lon = prendi(Int32Array, n), ed = prendi(Uint32Array, m), ea = prendi(Uint32Array, m), lun = prendi(Uint16Array, m), cls = prendi(Uint8Array, m), nome = prendi(Uint32Array, m), pin = prendi(Uint32Array, m + 1), poly = prendi(Int16Array, np * 2), lens = prendi(Uint16Array, nn);
    const td = new TextDecoder(), nomi = []; let p = o; for (let i = 0; i < nn; i++) { nomi.push(td.decode(new Uint8Array(buf, p, lens[i]))); p += lens[i]; }
    const deg = new Uint32Array(n + 1); for (let e = 0; e < m; e++) { deg[ed[e] + 1]++; deg[ea[e] + 1]++; }
    for (let i = 0; i < n; i++) deg[i + 1] += deg[i];
    const ini = deg, pos2 = ini.slice(0, n), adj = new Uint32Array(2 * m);
    for (let e = 0; e < m; e++) { adj[pos2[ed[e]]++] = e * 2; adj[pos2[ea[e]]++] = e * 2 + 1; }
    const griglia = new Map(), ck = (la, lo) => Math.floor(la / 2000) * 100000 + Math.floor(lo / 3000);
    for (let i = 0; i < n; i++) { const k = ck(lat[i], lon[i]); (griglia.get(k) || griglia.set(k, []).get(k)).push(i); }
    /* componenti connesse: le mete si agganciano solo alla rete principale, per non finire su un tratto isolato */
    const comp = new Int32Array(n).fill(-1); let migliore = 0, mc = -1, nc = 0; const pila = new Uint32Array(n);
    for (let i = 0; i < n; i++) { if (comp[i] >= 0) continue; let top = 0, cnt = 0; pila[top++] = i; comp[i] = nc;
      while (top) { const u = pila[--top]; cnt++; for (let k = ini[u]; k < ini[u + 1]; k++) { const e = adj[k] >> 1, v = (adj[k] & 1) ? ed[e] : ea[e]; if (comp[v] < 0) { comp[v] = nc; pila[top++] = v; } } }
      if (cnt > migliore) { migliore = cnt; mc = nc; } nc++; }
    G = { n, m, lat, lon, ed, ea, lun, cls, nome, pin, poly, nomi, ini, adj, griglia, ck, comp, mc };
    return G;
  }
  function piuVicino(la, lo) {
    const { lat, lon, griglia } = G; let best = -1, bd = Infinity; const c0 = [Math.floor(la * 1e6 / 2000), Math.floor(lo * 1e6 / 3000)];
    for (let r = 0; r < 12; r++) {
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const l = griglia.get((c0[0] + dx) * 100000 + (c0[1] + dy)); if (!l) continue;
        for (const i of l) { if (G.comp[i] !== G.mc) continue; const d = hav(la, lo, lat[i] / 1e6, lon[i] / 1e6); if (d < bd) { bd = d; best = i; } }
      }
      if (best >= 0 && bd < r * 150) break;
    }
    return best < 0 ? null : { i: best, d: bd };
  }
  function costo(e, o) {
    const c = G.cls[e]; let f = FATT[c & 15] || 1.1, t;
    if (c & 16) { if (o.passeggino) return Infinity; f *= 2.2; }
    t = G.lun[e] / o.vel * f; if (c & 32) t += 12; return t;
  }
  function aStella(s, t, o) {
    const { n, lat, lon, ed, ea, ini, adj } = G, g = new Float32Array(n).fill(Infinity), prima = new Int32Array(n).fill(-1), fatto = new Uint8Array(n);
    const hk = [], hn = []; const push = (k, v) => { let i = hk.length; hk.push(k); hn.push(v); while (i > 0) { const p = (i - 1) >> 1; if (hk[p] <= k) break; hk[i] = hk[p]; hn[i] = hn[p]; i = p; } hk[i] = k; hn[i] = v; };
    const pop = () => { const v = hn[0], k0 = hk.pop(), n0 = hn.pop(); if (hk.length) { let i = 0; const L = hk.length; for (;;) { let c = 2 * i + 1; if (c >= L) break; if (c + 1 < L && hk[c + 1] < hk[c]) c++; if (hk[c] >= k0) break; hk[i] = hk[c]; hn[i] = hn[c]; i = c; } hk[i] = k0; hn[i] = n0; } return v; };
    const tl = lat[t] / 1e6, to = lon[t] / 1e6, h = u => hav(lat[u] / 1e6, lon[u] / 1e6, tl, to) / o.vel * 0.88;
    g[s] = 0; push(h(s), s); let esp = 0;
    while (hk.length) {
      const u = pop(); if (fatto[u]) continue; fatto[u] = 1; if (u === t) break; if (++esp > 900000) break;
      for (let k = ini[u]; k < ini[u + 1]; k++) { const ee = adj[k], e = ee >> 1, v = (ee & 1) ? ed[e] : ea[e], c = costo(e, o); if (c === Infinity) continue; const ng = g[u] + c; if (ng < g[v]) { g[v] = ng; prima[v] = ee; push(ng + h(v), v); } }
    }
    if (!isFinite(g[t])) return null;
    const arc = []; for (let v = t; v !== s;) { const ee = prima[v]; arc.push(ee); v = (ee & 1) ? ea[ee >> 1] : ed[ee >> 1]; } arc.reverse();
    return { arc, sec: g[t] };
  }
  function geomArco(ee) {
    const { lat, lon, ed, ea, pin, poly } = G, e = ee >> 1, pts = []; let la = lat[ed[e]], lo = lon[ed[e]]; pts.push([lo / 1e6, la / 1e6]);
    for (let k = pin[e]; k < pin[e + 1]; k++) { la += poly[2 * k] * 10; lo += poly[2 * k + 1] * 10; pts.push([lo / 1e6, la / 1e6]); }
    pts.push([lon[ea[e]] / 1e6, lat[ea[e]] / 1e6]); return (ee & 1) ? pts.reverse() : pts;
  }
  const rotta = async (p1, p2, o) => {
    let r = await rotta1(p1, p2, o);
    if (!r && o.passeggino) { r = await rotta1(p1, p2, { ...o, passeggino: false }); if (r) r.conScale = true; }
    return r;
  };
  const rotta1 = async (p1, p2, o) => {
    await caricaGrafo(); const s = piuVicino(p1[0], p1[1]), t = piuVicino(p2[0], p2[1]); if (!s || !t || s.d > 900 || t.d > 900) return null;
    const r = s.i === t.i ? { arc: [], sec: 0 } : aStella(s.i, t.i, o); if (!r) return null;
    let linea = [[p1[1], p1[0]]]; let tot = 0; const grezzi = [];
    for (const ee of r.arc) { const gm = geomArco(ee), e = ee >> 1; linea.push(...gm); tot += G.lun[e]; grezzi.push({ nome: G.nomi[G.nome[e]] || "", m: G.lun[e], pts: gm, scale: !!(G.cls[e] & 16) }); }
    const passi = []; for (const x of grezzi) { const u = passi[passi.length - 1]; if (u && u.nome === x.nome && u.scale === x.scale) { u.m += x.m; u.pts = u.pts.concat(x.pts); } else passi.push({ ...x }); }
    for (let k = 0; k < passi.length;) { const x = passi[k]; if (passi.length > 1 && x.m < 25 && !x.scale) { const v = passi[k > 0 ? k - 1 : k + 1]; v.m += x.m; v.pts = k > 0 ? v.pts.concat(x.pts) : x.pts.concat(v.pts); passi.splice(k, 1); const w = passi[k > 0 ? k - 1 : 0], n2 = passi[k]; if (w && n2 && w !== n2 && w.nome === n2.nome && w.scale === n2.scale) { w.m += n2.m; w.pts = w.pts.concat(n2.pts); passi.splice(k, 1); } } else k++; }
    passi.forEach(p => { p.in = rumo(p.pts, false); p.dir = rumo(p.pts, true); });
    linea.push([p2[1], p2[0]]);
    const conn = s.d + t.d; tot += conn;
    return { linea, passi, m: tot, sec: r.sec + conn / o.vel, conn, scale: passi.some(p => p.scale) };
  };
  const bearing = (a1, b1) => (Math.atan2((b1[0] - a1[0]) * Math.cos(a1[1] * Math.PI / 180), b1[1] - a1[1]) * 180 / Math.PI + 360) % 360;
  const diffAng = (x, y) => ((x - y + 540) % 360) - 180;
  /* direzione di un tratto, misurata su circa 25 m dall'inizio (o dalla fine) per non farsi ingannare dai vertici vicini */
  function rumo(pts, fine) {
    const q = fine ? pts.slice().reverse() : pts; let acc = 0, k = 1;
    for (; k < q.length - 1; k++) { acc += hav(q[k - 1][1], q[k - 1][0], q[k][1], q[k][0]); if (acc >= 25) break; }
    const r = bearing(q[0], q[Math.min(k, q.length - 1)]); return fine ? (r + 180) % 360 : r;
  }
  const dove = p => (p.nome ? `su ${p.nome}` : p.scale ? "sulle scale" : "sul percorso pedonale");
  function istruzioni(passi) {
    return passi.map((p, i) => {
      if (i === 0) return `Parti e cammina ${dove(p)} per ${km(p.m)}`;
      const d = diffAng(p.in, passi[i - 1].dir), ad = Math.abs(d), lato = d > 0 ? "destra" : "sinistra";
      const verbo = ad < 25 ? "Prosegui" : ad < 60 ? `Svolta leggermente a ${lato}` : ad < 135 ? `Gira a ${lato}` : "Torna indietro";
      return `${verbo} ${dove(p)} per ${km(p.m)}`;
    });
  }

  /* ---------- metro ---------- */
  async function caricaMetro() { if (!MET) MET = await (await fetch("mappa/metro.json")).json(); return MET; }
  const VM = { tube: 11, dlr: 8, "elizabeth-line": 15, overground: 11 }, SOSTA = 35, ATTESA = 180, CAMBIO = 150;
  function lineeAttive(iso) { const oggi = iso || oggiIso(); if (oggi === "2026-12-25") return null; return MET.l.map(l => !(oggi === "2026-12-26" && l[0] === "elizabeth")); }
  function dijkstraMetro(s0, attive) {
    const S = MET.s.length, L = MET.l.length, N = S * L, dist = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), servite = Array.from({ length: S }, () => []);
    const vic = Array.from({ length: N }, () => []);
    MET.e.forEach(([x, y, l, d]) => { if (!attive[l]) return; const t = d / (VM[MET.l[l][3]] || 11) + SOSTA; vic[x * L + l].push([y * L + l, t]); vic[y * L + l].push([x * L + l, t]); if (!servite[x].includes(l)) servite[x].push(l); if (!servite[y].includes(l)) servite[y].push(l); });
    const coda = [];
    for (const l of servite[s0]) { dist[s0 * L + l] = ATTESA; coda.push([ATTESA, s0 * L + l]); }
    while (coda.length) {
      let k = 0; for (let i = 1; i < coda.length; i++) if (coda[i][0] < coda[k][0]) k = i; const [d, u] = coda.splice(k, 1)[0]; if (d > dist[u]) continue;
      const st0 = Math.floor(u / L), l0 = u % L;
      for (const [v, t] of vic[u]) if (d + t < dist[v]) { dist[v] = d + t; prev[v] = u; coda.push([d + t, v]); }
      for (const l of servite[st0]) if (l !== l0 && d + CAMBIO < dist[st0 * L + l]) { dist[st0 * L + l] = d + CAMBIO; prev[st0 * L + l] = u; coda.push([d + CAMBIO, st0 * L + l]); }
    }
    return { dist, prev, L };
  }
  function legMetro(R, fine) {
    const { dist, prev, L } = R; let best = -1, bd = Infinity; for (let l = 0; l < L; l++) if (dist[fine * L + l] < bd) { bd = dist[fine * L + l]; best = fine * L + l; }
    if (best < 0) return null; const catena = []; for (let u = best; u >= 0; u = prev[u]) catena.push(u); catena.reverse();
    const tratti = []; for (const u of catena) { const s = Math.floor(u / L), l = u % L, ult = tratti[tratti.length - 1]; if (ult && ult.l === l) { if (ult.stazioni[ult.stazioni.length - 1] !== s) ult.stazioni.push(s); } else if (!ult || ult.stazioni[ult.stazioni.length - 1] !== s || ult.l !== l) tratti.push({ l, stazioni: [s] }); }
    const veri = tratti.filter(t => t.stazioni.length > 1); return { sec: bd, tratti: veri };
  }
  async function pianoMetro(p1, p2, o, pedonale) {
    await caricaMetro(); const attive = lineeAttive(); if (!attive) return { errore: "Il 25 dicembre la metro non circola." };
    const cand = (p, n) => MET.s.map((s, i) => [hav(p[0], p[1], s[1], s[2]), i]).sort((x, y) => x[0] - y[0]).slice(0, n).filter(x => x[0] < 2000);
    const cs = cand(p1, 4), ce = cand(p2, 4); if (!cs.length || !ce.length) return { errore: "Nessuna stazione vicina alla partenza o all'arrivo." };
    let mig = null;
    for (const [ds, si] of cs) { const R = dijkstraMetro(si, attive); for (const [de, ei] of ce) { if (si === ei) continue; const leg = legMetro(R, ei); if (!leg) continue; const tot = ds * 1.35 / o.vel + leg.sec + de * 1.35 / o.vel; if (!mig || tot < mig.tot) mig = { tot, si, ei, leg }; } }
    if (!mig) return { errore: "Nessun collegamento in metro trovato." };
    const A = MET.s[mig.si], B = MET.s[mig.ei], w1 = await rotta(p1, [A[1], A[2]], o), w2 = await rotta([B[1], B[2]], p2, o); if (!w1 || !w2) return { errore: "Percorso a piedi verso le stazioni non trovato." };
    const linee = [{ t: "piedi", linea: w1.linea }]; const passi = [{ tipo: "piedi", testo: `A piedi fino a ${A[0]}: ${km(w1.m)}, ${minuti(w1.sec)}` }];
    mig.leg.tratti.forEach((tr, i) => { const li = MET.l[tr.l], pts = tr.stazioni.map(s => [MET.s[s][2], MET.s[s][1]]); linee.push({ t: "metro", colore: li[2], linea: pts });
      passi.push({ tipo: "metro", colore: li[2], testo: `${i ? "Cambia e prendi" : "Prendi"} la ${li[1]} da ${MET.s[tr.stazioni[0]][0]} a ${MET.s[tr.stazioni[tr.stazioni.length - 1]][0]}: ${tr.stazioni.length - 1} ${tr.stazioni.length === 2 ? "fermata" : "fermate"}` }); });
    passi.push({ tipo: "piedi", testo: `Esci a ${B[0]} e cammina fino alla meta: ${km(w2.m)}, ${minuti(w2.sec)}` });
    linee.push({ t: "piedi", linea: w2.linea });
    return { sec: w1.sec + mig.leg.sec + w2.sec, m: w1.m + w2.m, linee, passi, nota: "Tempi stimati con orari medi: ritardi, chiusure e lavori non sono inclusi." + (o.passeggino ? " Nelle stazioni controlla gli ascensori per il passeggino." : "") };
  }

  /* ---------- calcolo e disegno ---------- */
  async function calcola() {
    const L1 = luogo(da), L2 = luogo(a);
    if (!L1 || !L2) { piani = [{ errore: da === "gps" ? "La posizione non è ancora disponibile: tocca «Usa la mia posizione» oppure scegli una partenza dall'elenco." : "Scegli la partenza e la meta." }]; render(); monta(); return; }
    const o = { vel: passeggino ? 1.1 : VEL, passeggino };
    piani = [{ attesa: true }]; render(); monta();
    try {
      const w = await rotta(L1.ll, L2.ll, o);
      const out = [];
      if (w) out.push({ tipo: "piedi", titolo: "A piedi", sec: w.sec, m: w.m, linee: [{ t: "piedi", linea: w.linea }], passi: istruzioni(w.passi).map(t => ({ tipo: "piedi", testo: t })), fine: `Arrivo: ${L2.nome}`, nota: w.scale ? "Il percorso comprende delle scale: con il passeggino cerca un ascensore o una rampa vicina." : "" });
      else out.push({ errore: "Percorso a piedi non trovato: partenza o meta fuori dall'area della mappa, oppure raggiungibile solo con le scale (prova a togliere «Evita le scale»)." });
      let met = null; try { met = await pianoMetro(L1.ll, L2.ll, o); } catch { met = { errore: "Percorso in metro non disponibile." }; }
      if (met && !met.errore) out.push(Object.assign({ tipo: "metro", titolo: "Con la metro" }, met)); else if (met) out.push({ tipo: "metro", titolo: "Con la metro", nota: met.errore, errore: met.errore, soft: true });
      const ok = out.filter(x => !x.errore).sort((x, y) => x.sec - y.sec); if (ok.length > 1 && ok[0].tipo === "metro" && ok[1].sec - ok[0].sec > 120) ok[0].consigliato = true; else if (ok.length) ok[0].consigliato = true;
      piani = out; scelto = Math.max(0, out.findIndex(x => x.consigliato));
    } catch (e) { piani = [{ errore: "Calcolo non riuscito: " + ((e && e.message) || "errore") }]; }
    render(); monta(); if (piani[scelto] && !piani[scelto].errore) disegnaRotta(piani[scelto]);
  }
  function disegnaRotta(p) {
    if (!map || !map.getSource || !map.getSource("rotta") || !p || p.errore) return;
    const feat = p.linee.map(l => ({ type: "Feature", properties: { t: l.t === "metro" ? "metro" : "piedi", colore: l.t === "metro" ? l.colore : "#1a5f9e" }, geometry: { type: "LineString", coordinates: l.linea } }));
    map.getSource("rotta").setData({ type: "FeatureCollection", features: feat });
    const pts = p.linee.flatMap(l => l.linea), b = pts.reduce((r, c) => [Math.min(r[0], c[0]), Math.min(r[1], c[1]), Math.max(r[2], c[0]), Math.max(r[3], c[1])], [180, 90, -180, -90]);
    map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: 40, maxZoom: 17, duration: 600 });
  }
  function controllaRotta() { /* avviso se ci si allontana molto dal percorso: ricalcolo su richiesta */ }

  /* ---------- schermata ---------- */
  function cartaStato() {
    const tot = CFG.file.reduce((s, f) => s + f.byte, 0);
    if (st.fase === "controllo") return `<div class="nome">Mappa offline</div><div class="desc">Controllo in corso.</div>`;
    if (st.fase === "scarico") return `<div class="nome">Scarico la mappa di Londra</div><progress max="100" value="${st.pct}" aria-label="Avanzamento del download"></progress><div class="desc" role="status">${st.pct}%, ${st.mb.toFixed(0)} di ${MB(tot)} MB. Tieni aperta l'app.</div><div class="riga"><button class="btn" data-az="m_annulla">Annulla</button></div>`;
    if (st.fase === "pronta") return `<div class="nome">Mappa offline pronta<span class="et">sul telefono</span></div><div class="desc">Mappa, percorsi a piedi e metro funzionano anche in modalità aereo. Dati © OpenStreetMap, Protomaps e Transport for London.</div><div class="riga"><button class="btn" data-az="m_elimina">Togli dal telefono</button></div>`;
    if (st.fase === "errore") return `<div class="nome">Mappa offline</div><div class="msg avv" role="alert">${esc(st.errore)}</div><div class="riga"><button class="btn pri" data-az="m_scarica">Riprova</button></div>`;
    return `<div class="nome">Mappa offline non ancora sul telefono</div><div class="desc">Il pacchetto (mappa e percorsi di Londra centrale) pesa circa ${MB(tot)} MB. Scaricalo adesso con il Wi-Fi: dopo funziona anche senza SIM e senza rete.</div><div class="riga"><button class="btn pri" data-az="m_scarica">Scarica la mappa (${MB(tot)} MB)</button></div>`;
  }
  function cartaPosizione() {
    const fuori = pos && !dentro(LONDRA, pos.lat, pos.lon);
    let t = "La posizione non è attiva.";
    if (permesso === "denied") t = "Il permesso per la posizione è negato: riattivalo nelle impostazioni del browser per questo sito.";
    else if (permesso === "non-disponibile") t = "Questo telefono non fornisce la posizione al browser.";
    else if (trovando) t = "Cerco la posizione, può servire qualche secondo all'aperto…";
    else if (pos) t = fuori ? "Sei fuori da Londra: scegli la partenza dall'elenco." : `Posizione attiva, precisione circa ${km(pos.acc || 0)}.`;
    else if (permesso === "errore") t = "Posizione non disponibile al momento: prova all'aperto.";
    return `<div class="nome">Posizione</div><div class="desc" role="status">${esc(t)} Il GPS funziona anche senza rete, ma non in galleria o sottoterra.</div>
      <div class="riga">${watch ? `<button class="btn" data-az="m_pos_off">Smetti di seguirmi</button>` : `<button class="btn pri" data-az="m_pos">Usa la mia posizione</button>`}</div>`;
  }
  function opzioni(sel, conGps) {
    const gruppi = [`<option value="casa"${sel === "casa" ? " selected" : ""}>Alloggio</option>`];
    TRIP.giorni.forEach((d, i) => { const o = d.tappe.map((t, k) => (t.ll ? `<option value="${i}-${k}"${sel === `${i}-${k}` ? " selected" : ""}>${esc((t.ora && !/^[A-Z]/.test(t.ora) ? t.ora.replace("~", "") + " " : "") + t.nome)}</option>` : "")).join(""); if (o) gruppi.push(`<optgroup label="${esc(d.breve)}">${o}</optgroup>`); });
    if (destMappa) gruppi.push(`<option value="mappa"${sel === "mappa" ? " selected" : ""}>Punto scelto sulla mappa</option>`);
    return (conGps ? `<option value="gps"${sel === "gps" ? " selected" : ""}>La mia posizione</option>` : "") + gruppi.join("");
  }
  function risultati() {
    if (!piani.length) return "";
    return piani.map((p, i) => {
      if (p.attesa) return `<div class="scheda"><div class="desc" role="status">Calcolo il percorso…</div></div>`;
      if (p.errore && !p.titolo) return `<div class="msg avv" role="alert">${esc(p.errore)}</div>`;
      if (p.errore) return `<div class="scheda"><div class="nome">${esc(p.titolo)}</div><div class="desc">${esc(p.errore)}</div></div>`;
      return `<div class="scheda${i === scelto ? " acceso" : ""}"><div class="nome">${esc(p.titolo)}: ${minuti(p.sec)}${p.tipo === "metro" ? ` (${km(p.m)} a piedi)` : `, ${km(p.m)}`}${p.consigliato ? `<span class="et">Consigliato</span>` : ""}</div>
        <ol class="passi">${p.passi.map(x => `<li${x.colore ? ` style="--lin:${x.colore}"` : ""}>${esc(x.testo)}</li>`).join("")}</ol>${p.fine ? `<div class="desc">${esc(p.fine)}</div>` : ""}${p.nota ? `<div class="desc piccolo">${esc(p.nota)}</div>` : ""}
        <div class="riga"><button class="btn${i === scelto ? "" : " pri"}" data-az="m_mostra" data-v="${i}">${i === scelto ? "Sulla mappa" : "Mostra sulla mappa"}</button>${da === "gps" && i === scelto ? `<button class="btn" data-az="m_ricalcola">Ricalcola da qui</button>` : ""}</div></div>`;
    }).join("");
  }
  function vista() {
    const gi = giornoM === null ? g : giornoM;
    const giorni = TRIP.giorni.map((d, i) => `<button class="chip" data-az="m_giorno" data-v="${i}" aria-pressed="${i === gi}">${d.iso.slice(8)}</button>`).join("");
    const pronta = st.fase === "pronta", oggi = oggiIso();
    return `<div class="scheda" id="mappa-stato">${cartaStato()}</div>
      <div class="scheda" id="mappa-pos">${cartaPosizione()}</div>
      ${pronta ? `<div class="chips" role="group" aria-label="Tappe del giorno sulla mappa">${giorni}</div>` : ""}
      <div id="mappa-segnaposto" class="mappa-segnaposto${pronta ? "" : " vuoto"}">${pronta ? "" : `<div class="desc">La mappa comparirà qui dopo il download.</div>`}</div>
      ${pronta ? `<p class="mute piccolo">Tocca un numero, una stazione, una fontanella, un bagno o un punto della mappa per sceglierlo come meta. Linee della metro: colori TfL, tratteggiate quando non sono in servizio. © OpenStreetMap contributors, Protomaps.</p>` : `<p class="mute piccolo">Senza scaricare la mappa i percorsi funzionano lo stesso, con la rete pedonale e la metro già salvate nell'app.</p>`}
      <form class="f scheda" data-form="m_percorso" id="mappa-form"><div class="nome">Percorso</div>
        <label class="mute" for="m-da">Partenza</label><select id="m-da" data-chg="m_da">${opzioni(da, true)}</select>
        <label class="mute" for="m-a">Meta</label><select id="m-a" data-chg="m_a"><option value="">Scegli la meta</option>${opzioni(a, false)}</select>
        <label class="c" style="min-height:46px"><input type="checkbox" data-chg="m_pass" data-v="x"${passeggino ? " checked" : ""}><span><b>Evita le scale</b><br><small class="mute">Per il passeggino di Ludovica. Cammino più lento.</small></span></label>
        ${oggi === "2026-12-25" ? `<div class="mute piccolo">Il 25 dicembre metro, treni e bus non circolano: il percorso è solo a piedi.</div>` : oggi === "2026-12-26" ? `<div class="mute piccolo">Il 26 dicembre la metro ha orario ridotto e la Elizabeth line è ferma.</div>` : ""}
        <div class="riga"><button class="btn pri" type="submit">Calcola il percorso</button></div></form>
      ${risultati()}`;
  }
  Object.assign(azioni, {
    m_scarica() { scarica(); }, m_annulla() { if (ctrl) ctrl.abort(); }, m_elimina() { elimina(); },
    m_pos() { seguiPosizione(); }, m_pos_off() { fermaPosizione(); },
    m_acqua(v) { const q = ACQ && ACQ[+v]; if (!q) return; destMappa = { nome: "Fontanella d'acqua" + (q[3] ? ", " + q[3] : ""), ll: [q[0], q[1]] }; a = "mappa"; da = pos && dentro(BB, pos.lat, pos.lon) ? "gps" : "casa"; tab = "viaggio"; vsub = "mappa"; msg = ""; scrollTo(0, 0); render(); calcola(); },
    m_wc(v) { const q = WCL && WCL[+v]; if (!q) return; destMappa = { nome: "Bagno pubblico" + (q[3] ? ", " + q[3] : ""), ll: [q[0], q[1]] }; a = "mappa"; da = pos && dentro(BB, pos.lat, pos.lon) ? "gps" : "casa"; vaiMappa(); calcola(); },
    m_acqua_mappa() { tab = "viaggio"; vsub = "mappa"; msg = ""; scrollTo(0, 0); render(); },
    m_metro(v) { const q = MET && MET.s[+v]; if (!q) return; destMappa = { nome: "Stazione " + q[0], ll: [q[1], q[2]] }; a = "mappa"; da = pos && dentro(BB, pos.lat, pos.lon) ? "gps" : "casa"; vaiMappa(); calcola(); },
    m_mt_da(v) { mt.da = v === "" ? null : +v; render(); }, m_mt_a(v) { mt.a = v === "" ? null : +v; render(); },
    m_mt_inverti() { const x = mt.da; mt.da = mt.a; mt.a = x; render(); },
    m_mt_reset() { mt = { da: null, a: null, iso: null }; render(); },
    async m_mt_tratta(v) { if (!MET) await caricaMetro(); const [gi, k] = String(v).split(":").map(Number), d = TRIP.giorni[gi], t = d && d.tappe[k]; if (!t || !t.ll) return; let p = TRIP.alloggio.ll; for (let j = k - 1; j >= 0; j--) if (d.tappe[j].ll) { p = d.tappe[j].casa ? TRIP.alloggio.ll : d.tappe[j].ll; break; }
      const a1 = stazVicina(t.ll, 400), d1 = stazVicina(p, 1500); mt = { da: d1 >= 0 ? d1 : null, a: a1 >= 0 ? a1 : null, iso: d.iso }; tab = "altro"; sub = "metro"; msg = ""; scrollTo(0, 0); render(); },
    m_metro_layer() { metroSuMappa = !metroSuMappa; if (map) ["metro-linee", "metro-staz"].forEach(l => { if (map.getLayer(l)) map.setLayoutProperty(l, "visibility", metroSuMappa ? "visible" : "none"); }); render(); monta(); },
    m_metro_mappa() { vaiMappa(); },
    m_tratta(v) { const [gi, k] = String(v).split(":").map(Number), d = TRIP.giorni[gi]; if (!d || !d.tappe[k]) return; let p = -1; for (let j = k - 1; j >= 0; j--) if (d.tappe[j].ll) { p = j; break; } da = p < 0 ? "casa" : `${gi}-${p}`; a = `${gi}-${k}`; giornoM = gi; vaiMappa(); calcola(); },
    m_ricalcola() { if (pos && dentro(BB, pos.lat, pos.lon)) da = "gps"; calcola(); },
    m_giorno(v) { giornoM = +v; render(); monta(); },
    m_da(v) { da = v; }, m_a(v) { a = v; disegnaDest(); }, m_pass(_, el) { passeggino = el.checked; },
    m_mostra(v) { scelto = +v; render(); monta(); if (map) disegnaRotta(piani[scelto]); }
  });
  Object.assign(moduli, { m_percorso() { calcola(); } });
  /* percorso a piedi tra due punti [lat, lon], usato anche dal percorso in volo */
  const rottaPiedi = (p1, p2) => rotta(p1, p2, { vel: VEL, passeggino: false });
  return { vista, monta, avvio, rottaPiedi, acquaHtml, wcHtml, metroHtml, metroPagina, caricaAcqua, pronta: () => st.fase === "pronta", stato: () => st.fase };
})();
