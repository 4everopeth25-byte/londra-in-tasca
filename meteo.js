/* Meteo animato: una scena a schermo intero (sole, luna, nuvole, pioggia, neve, nebbia, temporale) in base alla previsione del giorno.
   Usa i dati e le funzioni di app.js (meteo, luceGiorno, hhmm, codiceMeteo). Nessuna libreria, nessuna immagine: tutto disegnato su canvas.
   Con movimento ridotto o «calmo» disegna un solo fotogramma fermo. */
const Meteo = (() => {
  let dlg = null, cv = null, cx = null, raf = 0, W = 0, H = 0, T = 0, iso = null, fase = "giorno", sc = null, ultimo = 0;
  const lerp = (a, b, t) => a + (b - a) * t;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(",")})`; };
  const tipoDa = c => c === 0 ? "sereno" : c <= 2 ? "poco" : c === 3 ? "coperto" : c <= 48 ? "nebbia" : c <= 67 || (c >= 80 && c <= 82) ? "pioggia" : c <= 77 || (c >= 85 && c <= 86) ? "neve" : "temporale";
  const PAL = { sereno: ["#2f80ed", "#8ec5fc"], poco: ["#4a90e2", "#a9cfee"], coperto: ["#6b7785", "#aab4bf"], nebbia: ["#9aa5af", "#cfd6dc"], pioggia: ["#4b5666", "#7d8896"], neve: ["#8a98aa", "#d5dde6"], temporale: ["#2c3340", "#566072"] };
  const cielo = (tipo, f) => {
    const p = PAL[tipo], buio = ["sereno", "poco"].includes(tipo);
    if (f === "giorno") return p;
    if (f === "tramonto") { const b = buio ? ["#2b2f5e", "#e88a4c"] : ["#3a3f52", "#a08a84"]; return [mix(p[0], b[0], .75), mix(p[1], b[1], .8)].map(c => c); }
    return buio ? ["#04070f", "#15233f"] : ["#0a0e17", "#222b3a"];
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function costruisci(m) {
    const tipo = m ? tipoDa(m.c) : "coperto", nu = { sereno: 0, poco: 4, coperto: 9, nebbia: 4, pioggia: 10, neve: 8, temporale: 11 }[tipo];
    const forte = m && ([65, 67, 82, 95, 96, 99].includes(m.c) || m.p >= 80), lieve = m && [51, 53, 56, 61, 71, 85].includes(m.c);
    const n = tipo === "pioggia" || tipo === "temporale" ? (forte ? 340 : lieve ? 110 : 210) : tipo === "neve" ? (forte ? 220 : 130) : 0;
    return {
      tipo, nubi: Array.from({ length: nu }, () => ({ x: rnd(-.2, 1.1), y: rnd(.04, tipo === "coperto" || tipo === "pioggia" || tipo === "temporale" ? .38 : .3), s: rnd(.7, 1.5), v: rnd(.004, .012) })),
      gocce: Array.from({ length: n }, () => ({ x: rnd(0, 1.2), y: rnd(0, 1), l: rnd(.018, .04), v: rnd(.014, .028) * (forte ? 1.3 : 1), o: rnd(.35, .8) })),
      fiocchi: Array.from({ length: tipo === "neve" ? n : 0 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(1.3, 3.8), v: rnd(.0016, .005), f: rnd(0, 6.28) })),
      stelle: Array.from({ length: 70 }, () => ({ x: rnd(0, 1), y: rnd(0, .6), r: rnd(.5, 1.6), f: rnd(0, 6.28) })),
      lampo: 0, bolt: null, nebbia: Array.from({ length: 5 }, (_, i) => ({ y: .45 + i * .09, x: rnd(0, 1), v: rnd(.0006, .0018) * (i % 2 ? -1 : 1) }))
    };
  }
  function nube(x, y, s, col) {
    cx.fillStyle = col; cx.beginPath();
    [[0, 0, 34], [30, -12, 40], [66, 0, 32], [34, 10, 36], [-24, 8, 24], [88, 8, 22]].forEach(([dx, dy, r]) => { cx.moveTo(x + dx * s + r * s, y + dy * s); cx.arc(x + dx * s, y + dy * s, r * s, 0, 6.2832); });
    cx.fill();
  }
  function profilo(base, col) {
    /* sagoma di Londra: Elizabeth Tower, London Eye, palazzi */
    cx.fillStyle = col; const u = W / 100, b = base;
    cx.beginPath(); cx.moveTo(0, H);
    const edif = [[0, 5], [4, 9], [9, 6], [13, 12], [18, 7], [22, 10], [27, 5]];
    edif.forEach(([x, h]) => { cx.lineTo(x * u, b - h * u * .8); cx.lineTo((x + 4) * u, b - h * u * .8); });
    cx.lineTo(31 * u, b); cx.lineTo(31 * u, b - 7 * u); cx.lineTo(33 * u, b - 7 * u);
    /* torre */
    cx.lineTo(33 * u, b - 24 * u); cx.lineTo(34.4 * u, b - 27 * u); cx.lineTo(35 * u, b - 33 * u); cx.lineTo(35.6 * u, b - 27 * u); cx.lineTo(37 * u, b - 24 * u); cx.lineTo(37 * u, b - 7 * u);
    [[38, 7], [43, 10], [48, 6], [52, 9], [57, 5]].forEach(([x, h]) => { cx.lineTo(x * u, b - h * u * .8); cx.lineTo((x + 4) * u, b - h * u * .8); });
    cx.lineTo(60 * u, b); cx.lineTo(100 * u, b); cx.lineTo(100 * u, H); cx.closePath(); cx.fill();
    /* ruota */
    const rx = 80 * u, ry = b - 14 * u, rr = 12 * u;
    cx.strokeStyle = col; cx.lineWidth = Math.max(1.2, u * .35); cx.beginPath(); cx.arc(rx, ry, rr, 0, 6.2832); cx.stroke();
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.2832 + T * .00004; cx.beginPath(); cx.moveTo(rx, ry); cx.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); cx.stroke(); }
    cx.beginPath(); cx.moveTo(rx - 5 * u, b); cx.lineTo(rx, ry); cx.lineTo(rx + 5 * u, b); cx.stroke();
    /* quadrante dell'orologio, l'unico punto acceso */
    cx.fillStyle = fase === "notte" || fase === "tramonto" ? "#ffcf6e" : "rgba(255,230,160,.65)"; cx.beginPath(); cx.arc(35 * u, b - 22 * u, u * .9, 0, 6.2832); cx.fill();
  }
  function disegna(dt) {
    if (!cx || !sc) return; T += dt;
    const [c1, c2] = cielo(sc.tipo, fase), g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    const notte = fase === "notte", ferma = calmo();
    if (notte || fase === "tramonto") { sc.stelle.forEach(s => { const a = (notte ? 1 : .35) * (.55 + .45 * Math.sin(T * .003 + s.f)) * (["sereno", "poco"].includes(sc.tipo) ? 1 : .25); cx.fillStyle = `rgba(255,255,255,${a})`; cx.beginPath(); cx.arc(s.x * W, s.y * H, s.r, 0, 6.2832); cx.fill(); }); }
    /* sole o luna */
    const vis = sc.tipo === "sereno" ? 1 : sc.tipo === "poco" ? .9 : .0, ax = notte ? .78 : fase === "tramonto" ? .22 : .72, ay = notte ? .18 : fase === "tramonto" ? .5 : .16;
    if (vis > 0 || (sc.tipo === "coperto" || sc.tipo === "nebbia")) {
      const al = vis > 0 ? 1 : .22, x = ax * W, y = ay * H, r = Math.min(W, H) * .075;
      const gl = cx.createRadialGradient(x, y, r * .4, x, y, r * 4.2); gl.addColorStop(0, notte ? `rgba(220,230,255,${.35 * al})` : `rgba(255,224,140,${.55 * al})`); gl.addColorStop(1, "rgba(255,255,255,0)"); cx.fillStyle = gl; cx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
      if (!notte && vis > 0) { cx.strokeStyle = `rgba(255,236,170,${.5 * al})`; cx.lineWidth = 2; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.2832 + T * .0002; cx.beginPath(); cx.moveTo(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4); cx.lineTo(x + Math.cos(a) * r * (k % 2 ? 2 : 2.4), y + Math.sin(a) * r * (k % 2 ? 2 : 2.4)); cx.stroke(); } }
      cx.fillStyle = notte ? `rgba(240,244,255,${al})` : fase === "tramonto" ? `rgba(255,170,90,${al})` : `rgba(255,223,120,${al})`; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill();
      if (notte) { cx.fillStyle = `rgba(190,200,225,${.55 * al})`; [[-.3, -.2, .22], [.25, .15, .16], [-.1, .35, .12]].forEach(([dx, dy, k]) => { cx.beginPath(); cx.arc(x + dx * r, y + dy * r, k * r, 0, 6.2832); cx.fill(); }); }
    }
    /* nubi */
    const scura = ["pioggia", "temporale"].includes(sc.tipo), col = notte ? (scura ? "rgba(40,48,62,.92)" : "rgba(70,82,104,.8)") : fase === "tramonto" ? (scura ? "rgba(70,70,84,.92)" : "rgba(235,170,140,.85)") : scura ? "rgba(88,98,112,.95)" : sc.tipo === "coperto" ? "rgba(190,198,208,.92)" : sc.tipo === "neve" ? "rgba(214,222,232,.95)" : "rgba(255,255,255,.92)";
    sc.nubi.forEach(n => { if (!ferma) { n.x += n.v * dt / 16 * .12; if (n.x > 1.25) n.x = -.35; } nube(n.x * W, n.y * H + 20, n.s * Math.min(W, 520) / 360, col); });
    /* nebbia */
    if (sc.tipo === "nebbia") sc.nebbia.forEach(b => { if (!ferma) { b.x += b.v * dt / 16; if (b.x > 1) b.x -= 1; if (b.x < -1) b.x += 1; } const gr = cx.createLinearGradient(0, (b.y - .06) * H, 0, (b.y + .06) * H); gr.addColorStop(0, "rgba(220,226,232,0)"); gr.addColorStop(.5, notte ? "rgba(120,130,150,.5)" : "rgba(235,240,244,.65)"); gr.addColorStop(1, "rgba(220,226,232,0)"); cx.fillStyle = gr; cx.fillRect((b.x - 1) * W, (b.y - .06) * H, W * 2, H * .12); });
    /* temporale */
    if (sc.tipo === "temporale") {
      if (!ferma) { if (sc.lampo <= 0 && Math.random() < .006) { sc.lampo = 1; const x0 = rnd(.15, .85) * W; sc.bolt = [[x0, H * .3]]; for (let k = 0; k < 7; k++) { const l = sc.bolt[sc.bolt.length - 1]; sc.bolt.push([l[0] + rnd(-34, 34), l[1] + H * .07]); } } sc.lampo = Math.max(0, sc.lampo - dt / 380); }
      if (sc.lampo > 0 && sc.bolt) { cx.fillStyle = `rgba(255,255,255,${sc.lampo * .35})`; cx.fillRect(0, 0, W, H); cx.strokeStyle = `rgba(255,248,200,${sc.lampo})`; cx.lineWidth = 3; cx.beginPath(); sc.bolt.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); }
    }
    /* sagoma della città */
    profilo(H * .82, notte ? "#04070e" : fase === "tramonto" ? "#1a1626" : scura ? "#2a313b" : "#33404f");
    /* pioggia */
    if (sc.gocce.length) {
      cx.strokeStyle = notte ? "rgba(180,200,230,.7)" : "rgba(210,225,245,.75)"; cx.lineWidth = 1.4;
      sc.gocce.forEach(d => { if (!ferma) { d.y += d.v * dt / 16; d.x -= d.v * dt / 16 * .18; if (d.y > .84) { d.y = rnd(-.1, 0); d.x = rnd(0, 1.2); } } cx.globalAlpha = d.o; cx.beginPath(); cx.moveTo(d.x * W, d.y * H); cx.lineTo(d.x * W - d.l * H * .18, (d.y + d.l) * H); cx.stroke(); });
      cx.globalAlpha = 1;
    }
    /* neve */
    if (sc.fiocchi.length) { cx.fillStyle = "rgba(255,255,255,.92)"; sc.fiocchi.forEach(f => { if (!ferma) { f.y += f.v * dt / 16; f.f += dt * .0015; if (f.y > .86) { f.y = rnd(-.1, 0); f.x = rnd(0, 1); } } cx.beginPath(); cx.arc((f.x + Math.sin(f.f) * .012) * W, f.y * H, f.r, 0, 6.2832); cx.fill(); }); }
  }
  function ciclo(t) {
    if (!dlg || !dlg.open) { raf = 0; return; }
    const dt = Math.min(64, t - (ultimo || t)); ultimo = t; disegna(dt); raf = requestAnimationFrame(ciclo);
  }
  function misura() {
    if (!cv) return; const d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect(); W = Math.max(280, Math.round(r.width)); H = Math.max(360, Math.round(r.height));
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); cx = cv.getContext("2d"); cx.setTransform(d, 0, 0, d, 0, 0);
  }
  function pannello() {
    const d = TRIP.giorni.find(g => g.iso === iso), m = meteo.g[iso], l = luceGiorno(iso);
    const nome = m ? codiceMeteo(m.c)[0].toUpperCase() + codiceMeteo(m.c).slice(1) : "Nessun dato";
    document.getElementById("meteo-giorni").innerHTML = TRIP.giorni.map(g => `<button type="button" class="mt-pill${g.iso === iso ? " on" : ""}" data-meteo-giorno="${g.iso}" aria-pressed="${g.iso === iso}">${esc(g.breve)}</button>`).join("");
    document.getElementById("meteo-fasi").innerHTML = [["giorno", "Giorno"], ["tramonto", "Tramonto"], ["notte", "Notte"]].map(([k, n]) => `<button type="button" class="mt-pill${fase === k ? " on" : ""}" data-meteo-fase="${k}" aria-pressed="${fase === k}">${n}</button>`).join("");
    document.getElementById("meteo-testo").innerHTML = `<div class="mt-data">${esc(d ? d.data : iso)}</div>
      <div class="mt-grande">${m ? `${m.max}°<small>${m.min}°</small>` : "–"}</div><div class="mt-cond">${esc(nome)}</div>
      ${m ? `<div class="mt-riga"><span>Pioggia ${m.p}%</span>${l ? `<span>Alba ${hhmm(l[0])}</span><span>Tramonto ${hhmm(l[1])}</span>` : ""}</div>` : `<div class="mt-riga"><span>Serve la rete almeno una volta</span></div>`}
      ${m && m.tip ? `<div class="mt-nota">Tipico per questi giorni (media degli ultimi anni): non è ancora una previsione, si aggiorna da solo dal ${esc(dataBreve(oggiIso(new Date(new Date(iso + "T12:00:00").getTime() - 15 * 864e5))))}.</div>` : m ? `<div class="mt-nota">Previsione Open-Meteo${meteo.ts ? `, aggiornata ${esc(new Date(meteo.ts).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))}` : ""}.</div>` : ""}`;
  }
  function imposta(i) { iso = i; sc = costruisci(meteo.g[i]); T = 0; pannello(); if (calmo()) { misura(); disegna(0); } }
  function apri(i) {
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.id = "meteo-dlg"; dlg.className = "meteo-dlg"; dlg.setAttribute("aria-label", "Meteo animato");
      dlg.innerHTML = `<canvas id="meteo-cv" aria-hidden="true"></canvas><div class="mt-pannello"><div id="meteo-testo" role="status"></div><div id="meteo-giorni" class="mt-chips" role="group" aria-label="Giorno"></div><div id="meteo-fasi" class="mt-chips" role="group" aria-label="Momento della giornata"></div></div><button type="button" class="btn mt-chiudi" id="meteo-chiudi" aria-label="Chiudi il meteo">Chiudi</button>`;
      document.body.append(dlg); cv = dlg.querySelector("#meteo-cv");
      dlg.addEventListener("click", e => { const g = e.target.closest("[data-meteo-giorno]"), f = e.target.closest("[data-meteo-fase]"); if (g) imposta(g.dataset.meteoGiorno); else if (f) { fase = f.dataset.meteoFase; pannello(); if (calmo()) disegna(0); } else if (e.target.closest("#meteo-chiudi")) dlg.close(); });
      dlg.addEventListener("close", () => { if (!dlg.open) { if (raf) cancelAnimationFrame(raf); raf = 0; } });
      addEventListener("resize", () => { if (dlg.open) { misura(); if (calmo()) disegna(0); } });
    }
    const h = new Date().getHours(), l = luceGiorno(i); fase = "giorno";
    if (i === oggiIso() && l) { const mi = h * 60 + new Date().getMinutes(); fase = mi < l[0] - 30 || mi > l[1] + 40 ? "notte" : mi > l[1] - 50 ? "tramonto" : "giorno"; }
    if (!dlg.open) dlg.showModal(); misura(); imposta(i); ultimo = 0; if (raf) cancelAnimationFrame(raf); raf = 0;
    if (!calmo()) raf = requestAnimationFrame(ciclo);
  }
  return { apri, tipoDa };
})();
