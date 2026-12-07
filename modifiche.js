"use strict";
/* Modifiche all'itinerario dal telefono. Gli organizzatori (Francesco) salvano su Supabase tabelle di «modifiche» che si sovrappongono a dati.js;
   tutti i telefoni le leggono all'apertura e le tengono in cache per l'uso senza rete. I permessi veri sono nelle policy del database.
   Usa di app.js: TRIP, esc, render, ricomponi, azioni, S. Usa di sondaggio.js: Sond.contesto(). */
const Mod = (() => {
  const URL_SB = "https://wecmatagiojrcaoimxvv.supabase.co", CHIAVE = "sb_publishable_5dCJJDSQstrpYgzCmSzkvw_wnHSVY81", CH = "lit-mod", TAB = "itinerario_modifiche";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  const CAMPI = { ora: 16, nome: 80, desc: 900, q: 160 };
  let righe = [], lettore = null, firma = "", dlg = null, occupato = false;
  try { righe = JSON.parse(localStorage.getItem(CH)) || []; if (!Array.isArray(righe)) righe = []; } catch { righe = []; }
  const testo = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000B-\u001F]/g, " ").trim().slice(0, n);
  const dati = o => { const r = {}; if (o && typeof o === "object") for (const [c, n] of Object.entries(CAMPI)) if (typeof o[c] === "string") r[c] = testo(o[c], n); return r; };
  const valida = x => x && typeof x === "object" && Number.isInteger(x.giorno) && x.giorno >= 0 && x.giorno < TRIP.giorni.length && typeof x.k === "string" && x.k.length <= 120 && ["mod", "nuova", "togli"].includes(x.azione) && UUID.test(String(x.id));
  const ord = (a, b) => new Date(a.ts) - new Date(b.ts);

  function applica() {
    const buone = righe.filter(valida).sort(ord);
    TRIP.giorni.forEach((d, gi) => {
      if (!d.orig) { d.orig = d.base; d.orig.forEach(t => { t.o = t.nome; }); }
      let r = d.orig.map(t => ({ ...t })); const tolte = [];
      for (const x of buone.filter(y => y.giorno === gi)) {
        if (x.azione === "togli") { const t = r.find(z => z.o === x.k); if (t) { tolte.push({ o: t.o, nome: t.nome, ora: t.ora }); r = r.filter(z => z !== t); } }
        else if (x.azione === "mod") { const t = r.find(z => z.o === x.k); if (t) { const n = dati(x.dati); if (n.q !== undefined && n.q !== t.q) delete t.ll; Object.assign(t, n); t.mod = true; } }
        else {
          const n = dati(x.dati); if (!n.nome) continue;
          const t = { ora: "", desc: "", ...n, k: "m-" + x.id, o: "m-" + x.id, mod: true, nuovo: true }, i = r.findIndex(z => z.o === x.dopo);
          if (i < 0) r.push(t); else r.splice(i + 1, 0, t);
        }
      }
      d.base = r; d.tolte = tolte;
    });
  }
  const aggiorna = () => { applica(); if (typeof ricomponi === "function") ricomponi(); };
  const libero = () => { const a = document.activeElement; return !a || !a.closest || !a.closest("form,textarea,input,select"); };
  async function leggi() {
    if (!window.supabase || occupato) return;
    try {
      lettore = lettore || supabase.createClient(URL_SB, CHIAVE, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
      const r = await lettore.from(TAB).select("*").order("ts");
      if (r.error || !Array.isArray(r.data)) return;
      const f = JSON.stringify(r.data.map(x => [x.id, x.ts]));
      if (f === firma) return;
      firma = f; righe = r.data; try { localStorage.setItem(CH, JSON.stringify(righe)); } catch { /* spazio finito */ }
      aggiorna(); if (libero() && !(dlg && dlg.open) && typeof render === "function") render();
    } catch { /* senza rete: valgono le modifiche in cache */ }
  }
  const ctx = () => (typeof Sond !== "undefined" ? Sond.contesto() : {});
  const puoi = () => { const c = ctx(); return !!(c.cl && c.camp && c.me && (c.camp.organizzatori || []).some(x => String(x).toLowerCase() === String(c.me.nome).toLowerCase())); };
  const trova = (gi, o) => { const d = TRIP.giorni[gi]; return d && d.base.find(t => t.o === o); };

  function finestra() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog"); dlg.className = "popup mdlg"; dlg.setAttribute("aria-labelledby", "mdlg-t");
    dlg.innerHTML = `<form class="popup-corpo" method="dialog" id="mdlg-f"><h2 id="mdlg-t" class="popup-titolo"></h2>
      <label class="mc">Ora<input name="ora" maxlength="16" autocomplete="off" placeholder="es. 15:30"></label>
      <label class="mc">Nome<input name="nome" maxlength="80" required autocomplete="off"></label>
      <label class="mc">Descrizione<textarea name="desc" rows="4" maxlength="900"></textarea></label>
      <label class="mc">Indirizzo o luogo per la mappa<input name="q" maxlength="160" autocomplete="off" placeholder="es. Somerset House, Strand, London"></label>
      <p class="mute piccolo" id="mdlg-m" role="status"></p>
      <div class="riga"><button class="btn pri" type="submit" id="mdlg-ok">Salva per tutti</button><button class="btn" type="button" id="mdlg-no">Annulla</button></div>
      <div class="riga" id="mdlg-x"></div></form>`;
    document.body.appendChild(dlg);
    dlg.querySelector("#mdlg-no").addEventListener("click", () => dlg.close());
    return dlg;
  }
  const msg = t => { const m = dlg.querySelector("#mdlg-m"); if (m) m.textContent = t || ""; };
  async function scrivi(fn) {
    const { cl, camp, me } = ctx(); if (!cl || !camp || !me) throw new Error("Accesso non pronto: apri la pagina Idee con la rete attiva.");
    occupato = true;
    try { const r = await fn(cl, camp, me); if (r && r.error) throw r.error; } finally { occupato = false; }
    firma = ""; await leggi(); aggiorna(); if (typeof render === "function") render();
  }
  function apri({ gi, o, dopo }) {
    if (!puoi()) return;
    const nuova = o === undefined, t = nuova ? { ora: "", nome: "", desc: "", q: "" } : trova(gi, o); if (!t && !nuova) return;
    const f = finestra(), form = f.querySelector("#mdlg-f"), x = f.querySelector("#mdlg-x");
    f.querySelector("#mdlg-t").textContent = nuova ? "Nuova tappa" : "Modifica la tappa";
    for (const c of Object.keys(CAMPI)) form.elements[c].value = t[c] || "";
    msg(""); x.innerHTML = "";
    const bott = (id, tx, cl) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn " + (cl || ""); b.textContent = tx; b.id = id; x.appendChild(b); return b; };
    const eseguiB = (b, ok, fn) => b.addEventListener("click", async () => { if (ok && !confirm(ok)) return; msg("Salvataggio…"); try { await fn(); f.close(); } catch (e) { msg(e && e.message ? e.message : "Errore"); } });
    if (!nuova) {
      eseguiB(bott("mdlg-dopo", "Aggiungi una tappa dopo questa"), "", async () => { f.close(); apri({ gi, dopo: o }); });
      if (t.nuovo) eseguiB(bott("mdlg-del", "Elimina la tappa", "rosso"), "Eliminare questa tappa per tutti?", () => scrivi((cl) => cl.from(TAB).delete().eq("id", t.o.slice(2))));
      else {
        eseguiB(bott("mdlg-togli", "Togli la tappa", "rosso"), "Togliere questa tappa per tutti? Si può rimettere.", () => scrivi((cl, camp, me) => cl.from(TAB).insert({ campaign_id: camp.id, giorno: gi, k: t.o, azione: "togli", dati: {}, autore: me.nome })));
        if (t.mod) eseguiB(bott("mdlg-rip", "Ripristina l'originale"), "Tornare al testo originale per tutti?", () => scrivi((cl) => cl.from(TAB).delete().eq("giorno", gi).eq("k", t.o)));
      }
    }
    form.onsubmit = async ev => {
      ev.preventDefault();
      const v = dati({ ora: form.elements.ora.value, nome: form.elements.nome.value, desc: form.elements.desc.value, q: form.elements.q.value });
      if (!v.nome) { msg("Il nome è obbligatorio."); return; }
      msg("Salvataggio…");
      try {
        await scrivi((cl, camp, me) => nuova
          ? cl.from(TAB).insert({ campaign_id: camp.id, giorno: gi, k: "nuova", azione: "nuova", dati: v, dopo: dopo || null, autore: me.nome })
          : cl.from(TAB).insert({ campaign_id: camp.id, giorno: gi, k: o, azione: "mod", dati: v, autore: me.nome }));
        f.close();
      } catch (e) { msg(e && e.message ? e.message : "Errore: serve la rete."); }
    };
    f.showModal(); form.elements.nome.focus();
  }
  async function rimetti(gi, o) {
    if (!puoi() || !confirm("Rimettere questa tappa per tutti?")) return;
    try { await scrivi((cl) => cl.from(TAB).delete().eq("giorno", gi).eq("k", o).eq("azione", "togli")); } catch (e) { alert(e && e.message ? e.message : "Errore: serve la rete."); }
  }
  const barraGiorno = gi => {
    if (!puoi()) return "";
    const d = TRIP.giorni[gi], tolte = d.tolte || [];
    return `<div class="scheda mod-barra"><div class="nome">Modifica l'itinerario</div><div class="desc">Le modifiche valgono per tutti i telefoni. Solo tu puoi farle.</div>
      <div class="riga"><button class="btn pri" data-az="modNuova" data-v="${gi}">Aggiungi una tappa in fondo</button></div>
      ${tolte.length ? `<div class="desc" style="margin-top:8px">Tappe tolte:</div>` + tolte.map(t => `<div class="riga"><span class="mute">${esc(t.ora || "")} ${esc(t.nome)}</span><button class="btn" data-az="modRimetti" data-v="${gi}|${esc(t.o)}">Rimetti</button></div>`).join("") : ""}</div>`;
  };
  const pulsante = (gi, t) => (puoi() && !t.idea && !t.alt && t.o ? `<div class="riga"><button class="btn" data-az="modTappa" data-v="${gi}|${esc(t.o)}">Modifica</button></div>` : "");
  Object.assign(azioni, {
    modTappa(v) { const i = String(v).indexOf("|"); apri({ gi: +String(v).slice(0, i), o: String(v).slice(i + 1) }); },
    modNuova(v) { const gi = +v, d = TRIP.giorni[gi], ult = d && d.base[d.base.length - 1]; apri({ gi, dopo: ult && ult.o }); },
    modRimetti(v) { const i = String(v).indexOf("|"); rimetti(+String(v).slice(0, i), String(v).slice(i + 1)); }
  });
  /* all'avvio: modifiche in cache subito, poi la rete; il pulsante compare quando l'accesso del gruppo è pronto */
  aggiorna();
  leggi(); setInterval(() => { if (!document.hidden) leggi(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) leggi(); }); addEventListener("online", leggi);
  let provato = 0, ultimo = false; const t = setInterval(() => { const p = puoi(); if ((p !== ultimo) && typeof render === "function") { ultimo = p; if (libero()) render(); } if (++provato > 40 && !p) clearInterval(t); }, 1500);
  return { puoi, barraGiorno, pulsante, ricarica: leggi };
})();
