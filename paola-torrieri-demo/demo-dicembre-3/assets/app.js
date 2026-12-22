/* Paola Torrieri - demo dicembre 3 (Studio Digital Italia)
   Dati dimostrativi salvati solo in questo browser (localStorage).
   In produzione: Supabase (account e accessi), Stripe (pagamenti), piattaforma video protetta, servizio newsletter. */
(function () {
  var KEY = "pt3-db", SKEY = "pt3-sess", AKEY = "pt3-admin", VER = 3;
  var memo = {};
  function get(k, ses) { try { return (ses ? sessionStorage : localStorage).getItem(k); } catch (e) { return memo[k] || null; } }
  function put(k, v, ses) { try { if (v === null) (ses ? sessionStorage : localStorage).removeItem(k); else (ses ? sessionStorage : localStorage).setItem(k, v); } catch (e) { memo[k] = v; } }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(e) { return String(e || "").trim().toLowerCase(); }
  function eur(n) { return (Math.round(n * 100) / 100).toString().replace(".", ",") + " €"; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fdate(s) { if (!s) return ""; var p = s.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function mlabel(key, cap) { var p = key.split("-"), t = MESI[+p[1] - 1] + " " + p[0]; return cap === false ? t : t.charAt(0).toUpperCase() + t.slice(1); }
  var DOTERRA = "https://office.doterra.com/paolatorrieri/";

  /* ---------------- dati di esempio ---------------- */
  function L(t, d) { return { t: t, dur: d, video: true }; }
  var SEED = {
    ver: VER,
    products: [
      { id: "c-ie", type: "corso", title: "Intelligenza emotiva: riconoscere e gestire le emozioni", short: "Intelligenza emotiva", price: 69, cover: "online-zoom.jpg", status: "pubblicato", gift: ["l-libro"],
        desc: "6 video-lezioni da seguire quando vuoi, con esercizi pratici e attestato.",
        lessons: [L("Benvenuta: come usare il corso", "4:30"), L("Cosa sono le emozioni", "12:10"), L("Riconoscere ciò che senti", "14:45"), L("Dare un nome alle emozioni", "11:20"), L("Le emozioni nelle relazioni", "16:05"), L("Un piccolo piano per le prossime settimane", "9:40")],
        ex: ["Cosa ti aspetti da questo percorso? Scrivi tre parole.", "Ripensa a ieri: quale emozione è stata più presente?", "Quando senti un'emozione forte, dove la senti nel corpo?", "Scegli un'emozione di oggi e dalle un nome preciso. Com'è cambiata?", "Con chi ti è più difficile esprimere quello che provi? Perché?", "Scrivi un piccolo impegno per le prossime due settimane."],
        mats: ["Schede degli esercizi (PDF)", "La mappa delle emozioni (PDF)"] },
      { id: "c-ner", type: "corso", title: "Neroli: La Cura dei tuoi Talenti", short: "Neroli", price: 25, cover: "oli-goccia.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-zen", type: "corso", title: "Zenzero: Il Coraggio di Agire", short: "Zenzero", price: 25, cover: "oli-respiro.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-mir", type: "corso", title: "Mirra: Sentirti al Sicuro", short: "Mirra", price: 25, cover: "oli-mani.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-tea", type: "corso", title: "Tea Tree Olio della Purificazione - Maschile e Femminile", short: "Tea Tree", price: 25, cover: "mare-alba.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-pat", type: "corso", title: "Patchouli: Ritrovare il proprio Centro", short: "Patchouli", price: 25, cover: "bosco-pastello.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-cop", type: "corso", title: "Copaiba: Il Balsamo Interiore", short: "Copaiba", price: 25, cover: "online-zoom2.jpg", status: "pubblicato", gift: [],
        desc: "Corso online sull'olio, con la sua meditazione guidata.", lessons: [] },
      { id: "c-gen", type: "corso", title: "Genitori di adolescenti: comunicare senza litigare", short: "Genitori di adolescenti", price: 89, cover: "famiglia.jpg", status: "pubblicato", gift: ["l-libro"],
        desc: "4 incontri serali su Zoom. Le registrazioni restano qui.",
        lessons: [L("Incontro 1: capire l'adolescenza", "1:28:00"), L("Incontro 2: ascoltare senza giudicare", "1:31:00"), L("Incontro 3: regole, limiti e negoziazione", "1:26:00"), { t: "Incontro 4: gestire i conflitti", dur: "in diretta il 5 febbraio", video: false }],
        ex: ["Com'è oggi il dialogo con tuo figlio o tua figlia? Descrivilo in poche righe.", "Questa settimana prova ad ascoltare senza rispondere subito. Cosa è successo?", "Quali regole di casa vorresti rivedere insieme?", "Ripensa a un litigio recente: cosa diresti oggi?"],
        mats: ["Slide degli incontri (PDF)", "Il patto di famiglia da compilare (PDF)"] },
      { id: "c-bio", type: "corso", title: "Introduzione alla Bioanalogia Essenziale", short: "Bioanalogia Essenziale", price: 39, cover: "natura.jpg", status: "bozza", gift: [],
        desc: "3 video-lezioni per conoscere il metodo.",
        lessons: [L("Che cos'è la Bioanalogia", "10:00"), { t: "Il metodo in pratica", dur: "", video: false }, { t: "Domande e risposte", dur: "", video: false }] },
      { id: "c-oli", type: "presenza", title: "Oli essenziali ed emozioni: laboratorio pratico", short: "Laboratorio oli ed emozioni", price: 45, cover: "paola-fucsia.jpg", status: "pubblicato", gift: [],
        desc: "In studio a Vicenza, sabato 16 gennaio 2027. Dopo l'incontro qui trovi i materiali.", lessons: [], mats: ["Programma dell'incontro (PDF)", "Schede degli oli (dopo l'incontro)"] },
      { id: "x-dic", type: "meditazione", title: "Meditazione di dicembre: lasciare andare", short: "Il regalo di dicembre", price: 0, cover: "luce.jpg", status: "riservato", gift: [],
        desc: "12 minuti per chiudere l'anno con gentilezza. Riservata a chi ha l'area clienti.", lessons: [] },
      { id: "m-resp", type: "meditazione", title: "Ritorno al respiro", short: "Ritorno al respiro", price: 12, cover: "oli-mani.jpg", status: "pubblicato", gift: [],
        desc: "Meditazione guidata di 18 minuti, da ascoltare la sera.", lessons: [] },
      { id: "m-inc", type: "meditazione", title: "Meditazione sull'olio: Incenso", short: "Meditazione Incenso", price: 12, cover: "oli-respiro.jpg", status: "pubblicato", gift: [],
        desc: "Meditazione guidata in audio e video, la stessa della lezione sull'olio nel corso.", lessons: [] },
      { id: "m-lav", type: "meditazione", title: "Meditazione sull'olio: Lavanda", short: "Meditazione Lavanda", price: 12, cover: "oli-mani.jpg", status: "pubblicato", gift: [],
        desc: "Meditazione guidata in audio e video, la stessa della lezione sull'olio nel corso.", lessons: [] },
      { id: "m-cop", type: "meditazione", title: "Meditazione sull'olio: Copaiba", short: "Meditazione Copaiba", price: 12, cover: "oli-goccia.jpg", status: "pubblicato", gift: [],
        desc: "Meditazione guidata in audio e video, la stessa della lezione sull'olio nel corso.", lessons: [] },
      { id: "m-pat", type: "meditazione", title: "Meditazione sull'olio: Patchouli", short: "Meditazione Patchouli", price: 12, cover: "natura.jpg", status: "pubblicato", gift: [],
        desc: "Meditazione guidata in audio e video, la stessa della lezione sull'olio nel corso.", lessons: [] },
      { id: "g-oli", type: "guida", title: "Oli essenziali ed emozioni", short: "Mini-guida oli ed emozioni", price: 9, cover: "oli-goccia.jpg", status: "pubblicato", gift: [],
        desc: "Mini-guida di 32 pagine con un piccolo rituale per ogni olio.", lessons: [] },
      { id: "l-libro", type: "libro", title: "Il libro di Paola", short: "Il libro di Paola", price: 14, cover: "paola-libro.jpg", status: "pubblicato", gift: [],
        desc: "Il libro di Paola in versione digitale, in regalo con ogni corso.", lessons: [] },
      { id: "p-pack", type: "pacchetto", title: "Pacchetto Inizia da te", short: "Pacchetto Inizia da te", price: 16, cover: "paola-libro-ride.jpg", status: "pubblicato", gift: [], includes: ["m-resp", "g-oli"],
        desc: "Meditazione Ritorno al respiro + mini-guida Oli essenziali ed emozioni.", lessons: [] }
    ],
    payments: [
      { id: "pi_3QF1", date: "2026-11-28", email: "giulia.rossi@esempio.it", name: "Giulia Rossi", pid: "c-ie", amount: 69, via: "Stripe" },
      { id: "pi_3QK8", date: "2026-12-03", email: "giulia.rossi@esempio.it", name: "Giulia Rossi", pid: "m-resp", amount: 12, via: "Stripe" },
      { id: "pi_3QM2", date: "2026-12-09", email: "anna.bianchi@esempio.it", name: "Anna Bianchi", pid: "c-gen", amount: 89, via: "Stripe" },
      { id: "pi_3QN7", date: "2026-12-11", email: "laura.verdi@esempio.it", name: "Laura Verdi", pid: "p-pack", amount: 16, via: "Stripe" },
      { id: "pi_3QP4", date: "2026-12-12", email: "f.marchetti@esempio.it", name: "Francesca Marchetti", pid: "c-ie", amount: 69, via: "Stripe" },
      { id: "man_01", date: "2026-12-13", email: "s.colombo@esempio.it", name: "Silvia Colombo", pid: "c-oli", amount: 45, via: "Bonifico" }
    ],
    users: [
      { email: "giulia.rossi@esempio.it", name: "Giulia", pwd: "demo1234", newsletter: true, confirmed: true, since: "2026-11-28" },
      { email: "laura.verdi@esempio.it", name: "Laura", pwd: "demo1234", newsletter: false, confirmed: true, since: "2026-12-11" },
      { email: "f.marchetti@esempio.it", name: "Francesca", pwd: "demo1234", newsletter: true, confirmed: true, since: "2026-12-12" }
    ],
    grants: [], aliases: [], progress: { "giulia.rossi@esempio.it": { "c-ie": [0, 1] } },
    events: [
      { id: "e1", pid: "*", t: "Meditazione di gruppo per le clienti", date: "2027-01-08", time: "21:00", where: "Zoom" },
      { id: "e2", pid: "c-gen", t: "Genitori di adolescenti: incontro 4", date: "2027-02-05", time: "20:30", where: "Zoom" },
      { id: "e3", pid: "c-oli", t: "Laboratorio oli ed emozioni", date: "2027-01-16", time: "10:00", where: "Studio di Vicenza" },
      { id: "e4", pid: "c-ie", t: "Domande e risposte sul corso Intelligenza emotiva", date: "2027-01-21", time: "19:00", where: "Zoom" }
    ],
    board: [
      { date: "2026-12-15", pid: "*", t: "Il regalo di dicembre", body: "In questi giorni di corsa, ti lascio una meditazione per chiudere l'anno con gentilezza. La trovi qui nella tua area, è riservata a te." },
      { date: "2026-12-10", pid: "c-ie", t: "È online la lezione 6", body: "Con l'ultima lezione costruiamo insieme un piccolo piano per le prossime settimane. Poi scrivimi come va!" },
      { date: "2026-12-04", pid: "c-gen", t: "Le registrazioni degli incontri", body: "Trovi le registrazioni dei primi tre incontri. L'ultimo è in diretta il 5 febbraio." }
    ],
    qa: [
      { id: "q1", email: "giulia.rossi@esempio.it", name: "Giulia", pid: "c-ie", li: 1, date: "2026-12-06", q: "Nella lezione 2 parli di emozioni \"di sfondo\": come faccio a riconoscerle se non sono forti?", a: "Bella domanda, Giulia. Prova a fermarti tre volte al giorno, anche solo un minuto, e chiederti: com'è il mio respiro adesso? Le emozioni di sfondo si sentono più nel corpo che nei pensieri. Scrivilo nel diario per una settimana e poi ne riparliamo.", adate: "2026-12-07" },
      { id: "q2", email: "f.marchetti@esempio.it", name: "Francesca", pid: "c-ie", li: 3, date: "2026-12-18", q: "Mi capita di non riuscire a dare un nome a quello che sento, soprattutto la sera. È normale?", a: "", adate: "" }
    ],
    journal: { "giulia.rossi@esempio.it": [
      { date: "2026-12-12", pid: "c-ie", li: 1, prompt: "Ripensa a ieri: quale emozione è stata più presente?", text: "La fretta, che sotto era preoccupazione per il lavoro. Quando l'ho chiamata così si è un po' calmata.", mood: "Agitata" },
      { date: "2026-12-16", pid: "", li: -1, prompt: "Pensiero libero", text: "Oggi ho dato un nome alla rabbia, e si è fatta più piccola.", mood: "Serena" }
    ] },
    notes: {}, lastLesson: { "giulia.rossi@esempio.it": { pid: "c-ie", li: 2 } },
    subs: [
      { email: "marta.p@esempio.it", date: "2026-10-02" }, { email: "elena.f@esempio.it", date: "2026-10-19" },
      { email: "chiara.l@esempio.it", date: "2026-11-05" }, { email: "roberta.m@esempio.it", date: "2026-11-23" }, { email: "valeria.s@esempio.it", date: "2026-12-06" }
    ],
    news: [
      { date: "2026-12-01", subject: "La selezione di dicembre: raccogliersi", target: "Tutti gli iscritti", n: 7, opens: "57%" },
      { date: "2026-11-20", subject: "A gennaio un corso per genitori di adolescenti", target: "Tutti gli iscritti", n: 6, opens: "50%" }
    ],
    months: (function () {
      var m = [], keys = ["2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06", "2027-07", "2027-08", "2027-09", "2027-10", "2027-11"];
      keys.forEach(function (k) { m.push({ key: k, status: "attesa", theme: "", quote: "", olio: { t: "", d: "" }, corso: { pid: "", d: "" }, medit: { pid: "", d: "" }, lettura: { t: "", d: "" }, rituale: { t: "", d: "" }, nl: true }); });
      m[0] = { key: "2026-12", status: "pubblicato", theme: "Raccogliersi", quote: "Dicembre ci chiede di fermarci: non per fare bilanci, ma per ascoltare cosa è rimasto.",
        olio: { t: "Incenso", d: "Il mio olio per il raccoglimento di fine anno: due gocce nel diffusore prima della meditazione serale." },
        corso: { pid: "c-ie", d: "Da seguire con calma durante le feste, una lezione alla volta." },
        medit: { pid: "m-resp", d: "18 minuti per ritrovare calma e presenza, la sera o nei momenti di agitazione." },
        lettura: { t: "Il libro che sto leggendo", d: "Ogni mese un libro che mi ha fatto bene e perché lo consiglio. Titolo da scegliere con Paola." },
        rituale: { t: "Tre respiri prima di dormire", d: "Spegni gli schermi, due gocce di Incenso, tre respiri lenti e una cosa per cui sei grata oggi." }, nl: true };
      m[1] = { key: "2027-01", status: "programmato", theme: "Nuovi inizi", quote: "Non serve un anno nuovo per ricominciare: basta un giorno in cui ti scegli.",
        olio: { t: "Limone", d: "Per la chiarezza dei primi giorni dell'anno." }, corso: { pid: "c-gen", d: "Iniziano a gennaio gli incontri serali su Zoom." },
        medit: { pid: "", d: "" }, lettura: { t: "", d: "" }, rituale: { t: "", d: "" }, nl: true };
      return m;
    })()
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() { try { var d = JSON.parse(get(KEY)); if (d && d.ver === VER) return d; } catch (e) {} return clone(SEED); }
  var db = load();
  function save() { put(KEY, JSON.stringify(db)); }

  /* ---------------- logica comune ---------------- */
  function prod(id) { for (var i = 0; i < db.products.length; i++) if (db.products[i].id === id) return db.products[i]; return null; }
  function prodByTitle(t) {
    t = (t || "").split(" · ")[0].trim().toLowerCase();
    for (var i = 0; i < db.products.length; i++) { var p = db.products[i], pt = p.title.toLowerCase(), ps = p.short.toLowerCase(); if (p.status === "riservato") continue;
      if (pt === t || ps === t || pt.indexOf(t) === 0 || t.indexOf(ps) === 0) return p; }
    return null;
  }
  function canon(email) { email = norm(email); for (var i = 0; i < db.aliases.length; i++) if (db.aliases[i].from === email) return db.aliases[i].to; return email; }
  function user(email) { email = canon(email); for (var i = 0; i < db.users.length; i++) if (db.users[i].email === email) return db.users[i]; return null; }
  function paysOf(email) { email = canon(email); return db.payments.filter(function (p) { return canon(p.email) === email; }); }
  function owned(email) {
    email = canon(email); var ids = [];
    function add(id) { var p = prod(id); if (!p || ids.indexOf(id) >= 0) return; if (p.type === "pacchetto") { (p.includes || []).forEach(add); return; } ids.push(id); (p.gift || []).forEach(add); }
    paysOf(email).forEach(function (p) { add(p.pid); });
    db.grants.filter(function (g) { return g.email === email; }).forEach(function (g) { add(g.pid); });
    var u = user(email); if (u && u.confirmed && ids.length) add("x-dic");
    return ids;
  }
  function nlList() {
    var l = db.subs.map(function (s) { return s.email; });
    db.users.forEach(function (u) { if (u.newsletter && l.indexOf(u.email) < 0) l.push(u.email); });
    return l;
  }
  function curKey() { var d = new Date(), k = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2); for (var i = 0; i < db.months.length; i++) if (db.months[i].key === k) return k; return "2026-12"; }
  function month(k) { for (var i = 0; i < db.months.length; i++) if (db.months[i].key === k) return db.months[i]; return null; }
  function filled(m) { var n = 0; if (m.olio.t) n++; if (m.corso.pid) n++; if (m.medit.pid) n++; if (m.lettura.t) n++; if (m.rituale.t) n++; return n; }

  function toast(t) { var el = document.querySelector(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); } el.textContent = t; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove("show"); }, 4200); }

  /* acquisto (pagamento Stripe simulato) */
  function buy(label, email) {
    var p = prodByTitle(label); email = norm(email);
    if (!p) return null;
    var nm = email.split("@")[0].split(/[._]/)[0]; nm = nm.charAt(0).toUpperCase() + nm.slice(1);
    db.payments.unshift({ id: "pi_" + Math.random().toString(36).slice(2, 6).toUpperCase(), date: today(), email: email, name: (user(email) || {}).name || nm, pid: p.id, amount: p.price, via: "Stripe" });
    save(); return p;
  }

  /* ---------------- selezione del mese (sito) ---------------- */
  function itemCards(m, soft) {
    var out = [];
    var c = m.corso.pid && prod(m.corso.pid), md = m.medit.pid && prod(m.medit.pid);
    if (m.olio.t) out.push({ k: "Olio del mese", img: "oli-respiro.jpg", t: m.olio.t, d: m.olio.d, a: '<a class="more" href="' + DOTERRA + '" target="_blank" rel="noopener">Scoprilo</a>' });
    if (c) out.push({ k: "Corso del mese", img: c.cover, t: c.short, d: m.corso.d || c.desc, a: '<a class="more" href="corsi.html">Vedi il corso</a>' });
    if (md) out.push({ k: "Meditazione del mese", img: md.cover, t: md.short, d: m.medit.d || md.desc, a: '<a class="more" href="shop.html#digitali">Ascoltala</a>' });
    if (m.lettura.t) out.push({ k: "Lettura del mese", img: "paola-libro.jpg", t: m.lettura.t, d: m.lettura.d, a: "" });
    if (m.rituale.t) out.push({ k: "Rituale del mese", img: "luce.jpg", t: m.rituale.t, d: m.rituale.d, a: '<a class="more" href="newsletter.html">Ricevilo via email</a>' });
    return out.map(function (r) {
      if (soft) return '<a class="reco-card soft tilt reveal in" href="selezione-del-mese.html"><div class="ph"><img src="img/' + esc(r.img) + '" alt="" loading="lazy"><span class="kind">' + r.k + '</span></div><div class="cb lift"><h3>' + esc(r.t) + "</h3><p>" + esc(r.d) + "</p></div></a>";
      return '<article class="reco-card tilt reveal in"><div class="ph"><img src="img/' + esc(r.img) + '" alt="" loading="lazy"><span class="kind">' + r.k + '</span></div><div class="cb lift"><h3>' + esc(r.t) + "</h3><p>" + esc(r.d) + "</p>" + (r.a ? '<div class="foot">' + r.a + "</div>" : "") + "</div></article>";
    }).join("");
  }
  function renderHomeSel() {
    var g = document.getElementById("home-sel"); if (!g) return;
    var m = month(curKey()); if (!m || m.status !== "pubblicato") return;
    var html = itemCards(m, true).split("</a>").slice(0, 4).join("</a>") + "</a>";
    if (filled(m)) g.innerHTML = html;
    var t = document.getElementById("home-sel-t"); if (t) t.textContent = m.theme ? "Tema di " + MESI[+m.key.split("-")[1] - 1] + ": " + m.theme.toLowerCase() : "";
    var mm = document.getElementById("home-sel-m"); if (mm) mm.lastChild.textContent = " " + mlabel(m.key);
  }
  function renderSel() {
    var root = document.getElementById("sel-root"), tabs = document.getElementById("sel-tabs"); if (!root) return;
    var ck = curKey(), want = (location.search.match(/[?&]m=(\d{4}-\d{2})/) || [])[1];
    var vis = db.months.filter(function (m) { return (m.status === "pubblicato" && m.key <= ck) || m.key === want; });
    var next = db.months.filter(function (m) { return m.key > ck && (m.status === "programmato" || m.status === "pubblicato") && m.key !== want; })[0];
    var sel = want && month(want) ? want : (vis.length ? vis[vis.length - 1].key : ck);
    function draw() {
      tabs.innerHTML = vis.slice().reverse().map(function (m) { return '<button type="button" data-m="' + m.key + '" aria-pressed="' + (m.key === sel) + '">' + mlabel(m.key) + (m.key === ck ? " <small>questo mese</small>" : "") + "</button>"; }).join("") +
        (next ? '<span class="sel-next">In arrivo a ' + MESI[+next.key.split("-")[1] - 1] + (next.theme ? ": <em>" + esc(next.theme) + "</em>" : "") + "</span>" : "");
      var m = month(sel);
      if (!m) { root.innerHTML = ""; return; }
      root.innerHTML = '<div class="sel-head reveal in">' + (m.status !== "pubblicato" ? '<span class="month-tag">' + mlabel(m.key) + " · anteprima</span>" : "") + '<h2>' + (m.theme ? "Il tema del mese: <em>" + esc(m.theme) + "</em>" : "Tema in arrivo") + "</h2>" +
        (m.quote ? '<blockquote class="hand">' + esc(m.quote) + "<cite>Paola</cite></blockquote>" : "") + "</div>" +
        '<p class="swipe-hint" aria-hidden="true">Scorri →</p><div class="reco sel-grid">' + (itemCards(m) || '<p class="muted">I contenuti di questo mese stanno arrivando.</p>') + "</div>";
      tabs.querySelectorAll("[data-m]").forEach(function (b) { b.addEventListener("click", function () { sel = b.dataset.m; draw(); }); });
    }
    draw();
  }

  /* ---------------- area clienti ---------------- */
  function icon(n) {
    var P = { play: '<path fill="currentColor" d="M8 5v14l11-7z"/>', lock: '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z"/>', check: '<path fill="none" stroke="currentColor" stroke-width="2.2" d="m5 12 5 5 9-10"/>', back: '<path fill="none" stroke="currentColor" stroke-width="2" d="M15 5l-7 7 7 7"/>' };
    return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + P[n] + "</svg>";
  }
  var TYPE = { corso: "Corso online", presenza: "Corso in presenza", meditazione: "Meditazione audio", guida: "Mini-guida", libro: "Libro", pacchetto: "Pacchetto" };
  function initArea() {
    var root = document.getElementById("ac-root"); if (!root) return;
    var q = location.search;
    var newEmail = (q.match(/[?&]email=([^&]+)/) || [])[1]; newEmail = newEmail ? decodeURIComponent(newEmail) : "";
    var isNew = /[?&]nuovo=1/.test(q);
    function sess() { return get(SKEY, true); }
    function go(h) { if (location.hash !== h) location.hash = h; else render(); window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 130 }); }
    window.addEventListener("hashchange", render);

    function guest(msg) {
      var u = newEmail && user(newEmail);
      var banner = isNew && newEmail ? '<div class="ac-banner"><strong>Pagamento ricevuto, grazie!</strong> ' + (u ? "Hai già un accesso con <b>" + esc(newEmail) + "</b>: entra e trovi subito il nuovo contenuto." : "Ultimo passo: crea il tuo accesso con <b>" + esc(newEmail) + "</b>, la stessa email del pagamento. Ti ho mandato anche un'email con il link.") + "</div>" : "";
      root.innerHTML = banner + (msg || "") + '<div class="ac-grid">' +
        '<form class="ac-card" id="f-login" novalidate><h2>Entra</h2><p class="muted small">Hai già creato il tuo accesso? Entra con email e password.</p>' +
        '<label class="f" for="l-e">Email</label><input id="l-e" type="email" autocomplete="email" required value="' + esc(u ? newEmail : "") + '">' +
        '<label class="f" for="l-p">Password</label><input id="l-p" type="password" autocomplete="current-password" required>' +
        '<p class="ac-err" role="alert"></p><button class="btn">Entra</button><p class="small"><a href="#" data-forgot>Password dimenticata?</a></p></form>' +
        '<form class="ac-card' + (isNew && !u ? " hi" : "") + '" id="f-reg" novalidate><h2>Prima volta qui?</h2><p class="muted small">Dopo l\'acquisto crea il tuo accesso usando <b>la stessa email con cui hai pagato</b>: così il sito ti riconosce e ti mostra i tuoi corsi.</p>' +
        '<label class="f" for="r-n">Nome</label><input id="r-n" autocomplete="given-name" required>' +
        '<label class="f" for="r-e">Email usata per il pagamento</label><input id="r-e" type="email" autocomplete="email" required value="' + esc(u ? "" : newEmail) + '">' +
        '<label class="f" for="r-p">Scegli una password</label><input id="r-p" type="password" autocomplete="new-password" minlength="8" required placeholder="Almeno 8 caratteri">' +
        '<label class="consent"><input type="checkbox" id="r-nl"><span>Voglio ricevere la newsletter di Paola: una mail al mese con la selezione del mese e i nuovi corsi. <em>Facoltativo, puoi cambiare idea quando vuoi.</em></span></label>' +
        '<label class="consent"><input type="checkbox" id="r-pv" required><span>Ho letto l\'<a href="privacy-cookie.html">informativa privacy</a>.</span></label>' +
        '<p class="ac-err" role="alert"></p><button class="btn">Crea il mio accesso</button></form></div>' +
        '<div class="ac-how"><h3>Come funziona</h3><ol><li><b>Acquisti</b> un corso o un contenuto dal sito</li><li><b>Ricevi un\'email</b> con il link per entrare</li><li><b>Crei il tuo accesso</b> con la stessa email del pagamento</li><li><b>Trovi qui</b> solo quello che hai acquistato, da guardare quando vuoi</li></ol></div>' +
        '<div class="ac-demo"><strong>Per provare la demo</strong><ul><li>Giulia, già registrata: <code>giulia.rossi@esempio.it</code> password <code>demo1234</code> <button type="button" class="linkbtn" data-fill="giulia">compila</button></li><li>Anna ha pagato ma non ha ancora l\'accesso: registrati con <code>anna.bianchi@esempio.it</code> <button type="button" class="linkbtn" data-fill="anna">compila</button></li><li>Prova anche con un\'email che non ha acquisti: il sito non la fa entrare.</li><li>Oppure compra un corso dal sito con la tua email: poi torni qui.</li></ul></div>';
      var fl = root.querySelector("#f-login"), fr = root.querySelector("#f-reg");
      root.querySelector("[data-forgot]").addEventListener("click", function (e) { e.preventDefault(); toast("Demo: arriva un'email per scegliere una nuova password."); });
      root.querySelectorAll("[data-fill]").forEach(function (b) { b.addEventListener("click", function () {
        if (b.dataset.fill === "giulia") { fl.querySelector("#l-e").value = "giulia.rossi@esempio.it"; fl.querySelector("#l-p").value = "demo1234"; fl.querySelector("#l-p").focus(); }
        else { fr.querySelector("#r-n").value = "Anna"; fr.querySelector("#r-e").value = "anna.bianchi@esempio.it"; fr.querySelector("#r-p").value = "demo1234"; fr.querySelector("#r-n").focus(); }
      }); });
      fl.addEventListener("submit", function (e) {
        e.preventDefault(); var err = fl.querySelector(".ac-err"), em = fl.querySelector("#l-e").value, pw = fl.querySelector("#l-p").value, u2 = user(em);
        if (!u2 || u2.pwd !== pw) { err.textContent = "Email o password non corrette."; return; }
        if (!u2.confirmed) { err.textContent = "Conferma prima la tua email: trovi il link nella posta."; return; }
        put(SKEY, u2.email, true); go("#panoramica");
      });
      fr.addEventListener("submit", function (e) {
        e.preventDefault(); var err = fr.querySelector(".ac-err");
        var nm = fr.querySelector("#r-n").value.trim(), em = norm(fr.querySelector("#r-e").value), pw = fr.querySelector("#r-p").value;
        if (!nm || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { err.textContent = "Scrivi nome ed email."; return; }
        if (pw.length < 8) { err.textContent = "La password deve avere almeno 8 caratteri."; return; }
        if (!fr.querySelector("#r-pv").checked) { err.textContent = "Serve la presa visione dell'informativa privacy."; return; }
        if (user(em)) { err.innerHTML = "Hai già un accesso con questa email: entra dal riquadro <b>Entra</b>."; return; }
        if (!paysOf(em).length && !db.grants.some(function (g) { return g.email === canon(em); })) {
          err.innerHTML = "Con questa email non risultano acquisti. Usa <b>la stessa email con cui hai pagato</b>. Hai pagato con un'altra email? <a href=\"contatti.html\">Scrivimi</a> e la collego io."; return; }
        db.users.push({ email: canon(em), name: nm, pwd: pw, newsletter: fr.querySelector("#r-nl").checked, confirmed: false, since: today() }); save();
        root.innerHTML = '<div class="ac-card ac-mail"><h2>Controlla la posta</h2><p>Ti ho mandato un\'email a <b>' + esc(em) + '</b>: apri il link per confermare che l\'indirizzo è tuo. Serve a proteggere i tuoi corsi, così nessun altro può usare la tua email.</p>' +
          '<div class="mail-mock"><small>Da: Paola Torrieri · Oggetto: Conferma il tuo accesso</small><p>Ciao ' + esc(nm) + ', clicca qui sotto per entrare nella tua area. Ti aspettano i tuoi contenuti.</p><button class="btn" type="button" id="conf">Conferma la mia email</button></div><p class="small muted">Demo: in produzione questa è una vera email.</p></div>';
        root.querySelector("#conf").addEventListener("click", function () { var u3 = user(em); u3.confirmed = true; save(); put(SKEY, u3.email, true); toast("Benvenuta " + nm + "! Il tuo accesso è attivo."); go("#panoramica"); });
      });
    }

    /* ---------- area della cliente (dopo l'accesso) ---------- */
    var NAV = [["panoramica", "Panoramica"], ["corsi", "I miei corsi"], ["diario", "Il mio diario"], ["domande", "Domande a Paola"], ["incontri", "Incontri"], ["materiali", "Materiali"], ["percorsi", "Altri percorsi"], ["profilo", "Profilo"], ["ricevute", "Ricevute"]];
    var MOODS = ["Serena", "Grata", "Carica", "Stanca", "Agitata", "Triste"];
    function K(email) { return canon(email); }
    function progressOf(email, pid) { return (db.progress[K(email)] || {})[pid] || []; }
    function nextLesson(email, p) { var d = progressOf(email, p.id); for (var i = 0; i < p.lessons.length; i++) if (p.lessons[i].video && d.indexOf(i) < 0) return i; return 0; }
    function isDone(email, p) { var v = p.lessons.filter(function (l) { return l.video; }).length; return p.type === "corso" && v > 0 && progressOf(email, p.id).length >= p.lessons.length; }
    function evFor(ids) { return db.events.filter(function (e) { return e.pid === "*" || ids.indexOf(e.pid) >= 0; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }
    function boardFor(ids) { return db.board.filter(function (b) { return b.pid === "*" || ids.indexOf(b.pid) >= 0; }); }
    function fdl(d) { var p = d.split("-"); return +p[2] + " " + MESI[+p[1] - 1]; }
    function ics(e) {
      var d = e.date.replace(/-/g, ""), t = e.time.replace(":", "") + "00";
      var body = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Paola Torrieri//Area clienti//IT\r\nBEGIN:VEVENT\r\nUID:" + e.id + "@paolatorrieri\r\nDTSTAMP:" + today().replace(/-/g, "") + "T000000Z\r\nDTSTART;TZID=Europe/Rome:" + d + "T" + t + "\r\nDURATION:PT1H30M\r\nSUMMARY:" + e.t + "\r\nLOCATION:" + e.where + "\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n";
      try { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "incontro-paola-torrieri.ics"; document.body.appendChild(a); a.click(); a.remove(); } catch (x) { toast("Demo: si scarica l'evento per il calendario."); }
    }
    function evRow(e) {
      var p = e.pid !== "*" && prod(e.pid);
      return '<li class="ev"><span class="dt"><b>' + e.date.split("-")[2] + "</b>" + MESI[+e.date.split("-")[1] - 1].slice(0, 3) + '</span><span class="b"><b>' + esc(e.t) + "</b><small>" + esc(e.time) + " · " + esc(e.where) + (p ? " · " + esc(p.short) : " · per tutte le clienti") + '</small></span><span class="act"><button type="button" class="btn btn-sm btn-ghost" data-ics="' + e.id + '">Aggiungi al calendario</button>' + (e.where === "Zoom" ? '<button type="button" class="btn btn-sm" data-zoom>Entra su Zoom</button>' : "") + "</span></li>";
    }

    function dash(email) {
      var u = user(email); if (!u) { put(SKEY, null, true); return guest(); }
      var ids = owned(email), h = location.hash.replace("#", ""), m;
      var cur = "panoramica", view;
      if ((m = h.match(/^corso=([\w-]+)$/))) { cur = "corsi"; view = player(email, m[1], ids); }
      else if ((m = h.match(/^attestato=([\w-]+)$/))) { cur = "corsi"; view = attestato(u, m[1], ids); }
      else {
        if (NAV.some(function (n) { return n[0] === h; })) cur = h;
        view = { panoramica: overview, corsi: courses, diario: diary, domande: questions, incontri: meetings, materiali: materials, percorsi: catalog, profilo: profile, ricevute: purchases }[cur](email, ids, u);
      }
      root.innerHTML = '<div class="ac-top"><div><p class="hello">Ciao ' + esc(u.name) + '</p><p class="small muted">' + esc(u.email) + '</p></div><button type="button" class="linkbtn" id="ac-out">Esci</button></div>' +
        '<div class="ac-dash"><nav class="ac-side" aria-label="Area clienti">' + NAV.map(function (n) {
          var badge = n[0] === "domande" ? db.qa.filter(function (q) { return canon(q.email) === K(email) && q.a && !q.seen; }).length : 0;
          return '<a href="#' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : "") + ">" + n[1] + (badge ? '<span class="bdg">' + badge + "</span>" : "") + "</a>";
        }).join("") + '</nav><div class="ac-main">' + view + "</div></div>";
      root.querySelector("#ac-out").addEventListener("click", function () { put(SKEY, null, true); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} render(); });
      wire(email, u, ids);
    }

    function overview(email, ids, u) {
      var cs = ids.map(prod).filter(function (p) { return p.type === "corso"; });
      var last = (db.lastLesson[K(email)] || {}), lp = last.pid && ids.indexOf(last.pid) >= 0 ? prod(last.pid) : cs[0];
      var seen = 0; cs.forEach(function (p) { seen += progressOf(email, p.id).length; });
      var jn = (db.journal[K(email)] || []).length;
      var out = '<div class="ov-stats"><div><b>' + cs.length + "</b><span>corsi attivi</span></div><div><b>" + seen + "</b><span>lezioni viste</span></div><div><b>" + jn + "</b><span>pagine di diario</span></div></div>";
      if (lp && lp.type === "corso") {
        var li = last.pid === lp.id ? last.li : nextLesson(email, lp), done = progressOf(email, lp.id).length, tot = lp.lessons.length;
        out += '<a class="ov-resume" href="#corso=' + lp.id + '" data-lesson="' + li + '"><img src="img/' + esc(lp.cover) + '" alt=""><span class="b"><small>Riprendi da dove eri</small><b>' + esc(lp.short) + '</b><span class="pbar"><i style="width:' + Math.round(done / Math.max(1, tot) * 100) + '%"></i></span><em>Lezione ' + (li + 1) + " · " + esc(lp.lessons[li].t) + '</em></span><span class="go btn btn-sm">Continua</span></a>';
      } else if (!cs.length) out += '<div class="ac-card"><h2>Benvenuta nella tua area</h2><p>Qui trovi i contenuti che hai scelto. Quando ti iscrivi a un corso compare qui, con le lezioni, il diario e le domande a Paola.</p><a class="btn btn-sm" href="#percorsi">Guarda i percorsi</a></div>';
      var ev = evFor(ids).slice(0, 2), bd = boardFor(ids).slice(0, 2), gift = prod("x-dic"), mk = month(curKey());
      out += '<div class="ov-grid"><section class="ac-card"><h3>Prossimi incontri</h3>' + (ev.length ? '<ul class="evl">' + ev.map(evRow).join("") + "</ul>" : '<p class="muted small">Nessun incontro in programma.</p>') + '<a class="more" href="#incontri">Tutti gli incontri</a></section>' +
        '<section class="ac-card"><h3>Dalla bacheca di Paola</h3>' + bd.map(function (b) { return '<article class="post"><small>' + fdate(b.date) + "</small><b>" + esc(b.t) + "</b><p>" + esc(b.body) + "</p></article>"; }).join("") + "</section></div>";
      if (gift && ids.indexOf("x-dic") >= 0) out += '<a class="ov-gift" href="#corso=x-dic"><img src="img/' + gift.cover + '" alt=""><span><small>Il regalo del mese, solo per te</small><b>' + esc(gift.title) + "</b><span>" + esc(gift.desc) + '</span></span><span class="go">Ascolta</span></a>';
      if (mk && mk.quote) out += '<div class="ov-quote"><small>Il tema di ' + MESI[+mk.key.split("-")[1] - 1] + ": " + esc(mk.theme.toLowerCase()) + '</small><p class="hand">' + esc(mk.quote) + '</p><a class="more" href="#diario">Scrivi nel tuo diario</a></div>';
      var sug = suggest(ids).slice(0, 2);
      if (sug.length) out += '<h3 class="mt">Ti potrebbe interessare</h3><div class="sug">' + sug.map(function (p) { return '<a class="sug-i" href="#percorsi"><img src="img/' + esc(p.cover) + '" alt=""><span><small>' + TYPE[p.type] + "</small><b>" + esc(p.short) + "</b></span></a>"; }).join("") + "</div>";
      return out;
    }
    function suggest(ids) { return db.products.filter(function (p) { return p.status === "pubblicato" && p.type !== "pacchetto" && p.type !== "libro" && ids.indexOf(p.id) < 0; }); }

    function courseCard(email, p) {
      var vids = (p.lessons || []).length, done = progressOf(email, p.id).length;
      var meta = p.type === "corso" ? done + " di " + vids + " lezioni viste" : (p.type === "presenza" ? "Materiali e date dell'incontro" : p.desc);
      var bar = p.type === "corso" ? '<span class="pbar"><i style="width:' + Math.round(done / Math.max(1, vids) * 100) + '%"></i></span>' : "";
      var fin = isDone(email, p) ? '<span class="pill">Completato</span>' : "";
      return '<a class="ac-item" href="#corso=' + p.id + '"><img src="img/' + esc(p.cover) + '" alt=""><span class="b"><small>' + TYPE[p.type] + "</small><b>" + esc(p.short) + "</b>" + bar + '<span class="small muted">' + esc(meta) + "</span>" + fin + '</span><span class="go">' + (p.type === "corso" ? "Continua" : "Apri") + "</span></a>";
    }
    function courses(email, ids) {
      var cs = ids.map(prod).filter(function (p) { return p.type === "corso" || p.type === "presenza"; });
      var rs = ids.map(prod).filter(function (p) { return p.type !== "corso" && p.type !== "presenza"; });
      return "<h2>I miei corsi</h2>" + (cs.length ? '<div class="ac-list">' + cs.map(function (p) { return courseCard(email, p); }).join("") + "</div>" : '<p class="muted">Nessun corso per ora. <a href="#percorsi">Guarda i percorsi</a></p>') +
        (rs.length ? '<h2 class="mt">Meditazioni, guide e libri</h2><div class="ac-list">' + rs.map(function (p) { return courseCard(email, p); }).join("") + "</div>" : "");
    }

    var TAB = "ex";
    function player(email, pid, ids) {
      var p = prod(pid), back = '<p><a href="#corsi" class="back">' + icon("back") + " I miei corsi</a></p>";
      if (!p || ids.indexOf(pid) < 0) return back + '<div class="ac-card"><h2>' + icon("lock") + " Contenuto non disponibile</h2><p>Questo contenuto non è tra i tuoi percorsi. <a href=\"#percorsi\">Guarda gli altri percorsi</a></p></div>";
      var wm = '<span class="wm" aria-hidden="true">' + esc(K(email)) + "</span>";
      if (p.type === "corso") {
        var done = progressOf(email, pid), sel = +(sessionStorage.getItem("pt3-les-" + pid) || 0), ls = p.lessons[sel] || p.lessons[0];
        db.lastLesson[K(email)] = { pid: pid, li: sel }; save();
        var screen = ls && ls.video ? '<video src="media/lezione-demo.mp4" controls controlslist="nodownload noremoteplayback noplaybackrate" disablepictureinpicture disableremoteplayback playsinline preload="metadata" poster="img/' + esc(p.cover) + '"></video>' : '<div class="soon">' + icon("lock") + "<span>" + (ls ? "Disponibile presto: " + esc(ls.dur || "in caricamento") : "") + "</span></div>";
        var prompt = (p.ex && p.ex[sel]) || "Cosa ti porti via da questa lezione?";
        var note = ((db.notes[K(email)] || {})[pid + "-" + sel]) || "";
        var mine = db.qa.filter(function (q) { return canon(q.email) === K(email) && q.pid === pid && q.li === sel; });
        var tabs = [["ex", "Esercizio"], ["note", "Le mie note"], ["mat", "Materiali"], ["ask", "Fai una domanda"]];
        var panel = {
          ex: '<p class="ex-q">' + esc(prompt) + '</p><textarea id="ex-t" rows="4" placeholder="Scrivi qui. Lo leggi solo tu."></textarea><div class="btn-row"><button type="button" class="btn btn-sm" id="ex-s">Salva nel mio diario</button><a class="more" href="#diario">Apri il diario</a></div>',
          note: '<textarea id="nt-t" rows="5" placeholder="Appunti su questa lezione...">' + esc(note) + '</textarea><p class="small muted">Si salvano da sole mentre scrivi.</p>',
          mat: (p.mats || []).length ? '<ul class="mats">' + p.mats.map(function (m) { return "<li><span>" + esc(m) + '</span><button type="button" class="btn btn-sm btn-ghost" data-dl>Scarica</button></li>'; }).join("") + "</ul>" : '<p class="muted small">Per questa lezione non ci sono materiali.</p>',
          ask: (mine.length ? mine.map(qaBox).join("") : "") + '<textarea id="qa-t" rows="3" placeholder="Scrivi la tua domanda su questa lezione"></textarea><button type="button" class="btn btn-sm" id="qa-s">Invia a Paola</button><p class="small muted">Paola ti risponde qui, di solito entro due giorni. Ti arriva anche un\'email.</p>'
        }[TAB];
        var fin = isDone(email, p) ? '<div class="fin"><b>Hai completato il corso, complimenti!</b><a class="btn btn-sm" href="#attestato=' + pid + '">Il tuo attestato</a></div>' : "";
        return back + fin + '<div class="ac-course"><div><p class="eyebrow">' + TYPE[p.type] + "</p><h2>" + esc(p.title) + '</h2><div class="player" oncontextmenu="return false">' + screen + wm + '</div><div class="ls-head"><h3>' + (sel + 1) + ". " + esc(ls ? ls.t : "") + "</h3>" + (ls && ls.video ? '<button type="button" class="btn btn-sm btn-ghost" id="mark">' + (done.indexOf(sel) >= 0 ? icon("check") + " Vista" : "Segna come vista") + "</button>" : "") + '</div><p class="small muted">Il video si guarda qui, in streaming: non si scarica. Puoi rivederlo tutte le volte che vuoi.</p>' +
          '<div class="ptabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + (TAB === t[0]) + '">' + t[1] + "</button>"; }).join("") + '</div><div class="ppanel">' + panel + "</div></div>" +
          '<ol class="ls">' + p.lessons.map(function (l, i) { return '<li><button type="button" data-l="' + i + '" aria-current="' + (i === sel) + '"' + (l.video ? "" : " disabled") + '><span class="n">' + (done.indexOf(i) >= 0 ? icon("check") : i + 1) + '</span><span><b>' + esc(l.t) + "</b><small>" + esc(l.dur) + "</small></span></button></li>"; }).join("") + "</ol></div>";
      }
      if (p.type === "meditazione") return back + '<div class="ac-card ac-audio"><img src="img/' + esc(p.cover) + '" alt=""><div><p class="eyebrow">' + (p.status === "riservato" ? "Il regalo del mese" : "Meditazione audio") + "</p><h2>" + esc(p.title) + "</h2><p>" + esc(p.desc) + '</p><div class="player audio" oncontextmenu="return false"><audio src="media/meditazione-demo.mp3" controls controlslist="nodownload noplaybackrate" preload="metadata"></audio></div><p class="small muted">Si ascolta qui, anche dal telefono, quando vuoi.</p><a class="more" href="#diario">Dopo l\'ascolto, scrivi come ti senti</a></div></div>';
      if (p.type === "presenza") { var ev = db.events.filter(function (e) { return e.pid === pid; });
        return back + '<div class="ac-card"><p class="eyebrow">Corso in presenza</p><h2>' + esc(p.title) + "</h2><p>" + esc(p.desc) + "</p>" + (ev.length ? '<ul class="evl">' + ev.map(evRow).join("") + "</ul>" : "") + '<h3>Materiali</h3><ul class="mats">' + (p.mats || []).map(function (m) { return "<li><span>" + esc(m) + '</span><button type="button" class="btn btn-sm btn-ghost" data-dl>Scarica</button></li>'; }).join("") + "</ul></div>"; }
      return back + '<div class="ac-card ac-read"><p class="eyebrow">' + TYPE[p.type] + "</p><h2>" + esc(p.title) + '</h2><div class="reader" oncontextmenu="return false"><div class="page"><h3>Introduzione</h3><p>Testo di esempio. Qui si legge la guida pagina per pagina, dentro l\'area: in produzione il PDF si apre in un lettore protetto.</p><p>Paola decide dal gestionale se un contenuto si può anche scaricare oppure solo leggere qui.</p></div>' + wm + '</div><div class="pg"><button type="button" class="btn btn-sm btn-ghost" disabled>‹</button><span class="small">Pagina 1 di 32</span><button type="button" class="btn btn-sm btn-ghost" data-next>›</button></div></div>';
    }
    function qaBox(q) {
      var p = prod(q.pid);
      return '<article class="qa"><small>' + fdate(q.date) + (p ? " · " + esc(p.short) + (q.li >= 0 ? ", lezione " + (q.li + 1) : "") : "") + "</small><p><b>Tu:</b> " + esc(q.q) + "</p>" + (q.a ? '<div class="qa-a"><b>Paola</b> <small>' + fdate(q.adate) + "</small><p>" + esc(q.a) + "</p></div>" : '<span class="pill soft">In attesa di risposta</span>') + "</article>";
    }
    function attestato(u, pid, ids) {
      var p = prod(pid), back = '<p><a href="#corso=' + pid + '" class="back">' + icon("back") + " Torna al corso</a></p>";
      if (!p || ids.indexOf(pid) < 0) return back;
      return back + '<div class="cert" id="cert"><img src="img/logo-paola.png" alt=""><small>Attestato di partecipazione</small><h2>' + esc(u.name) + '</h2><p>ha completato il corso</p><h3>' + esc(p.title) + '</h3><p class="small">' + p.lessons.length + " lezioni · " + fdate(today()) + '</p><p class="hand">Paola Torrieri</p><p class="small muted">Counselor Dinamico Relazionale</p></div><div class="btn-row center"><button type="button" class="btn" id="print">Stampa o salva in PDF</button></div>';
    }
    function diary(email) {
      var list = (db.journal[K(email)] || []).slice().reverse();
      return '<h2>Il mio diario</h2><p class="muted">Lo leggi solo tu. Qui finiscono gli esercizi delle lezioni e i pensieri che vuoi fermare.</p>' +
        '<form class="ac-card" id="jr-f"><h3>Come ti senti oggi?</h3><div class="moods" role="group" aria-label="Umore">' + MOODS.map(function (m) { return '<button type="button" data-mood="' + m + '" aria-pressed="false">' + m + "</button>"; }).join("") + '</div><textarea id="jr-t" rows="4" placeholder="Scrivi liberamente..."></textarea><button class="btn btn-sm">Salva</button></form>' +
        '<div class="jr-list">' + (list.length ? list.map(function (j) { var p = j.pid && prod(j.pid); return '<article class="jr"><small>' + fdate(j.date) + (j.mood ? " · " + esc(j.mood) : "") + (p ? " · " + esc(p.short) + ", lezione " + (j.li + 1) : "") + '</small><p class="q">' + esc(j.prompt) + "</p><p>" + esc(j.text) + "</p></article>"; }).join("") : '<p class="muted">Il tuo diario è ancora vuoto.</p>') + "</div>";
    }
    function questions(email, ids) {
      var mine = db.qa.filter(function (q) { return canon(q.email) === K(email); }).slice().reverse();
      mine.forEach(function (q) { if (q.a) q.seen = true; }); save();
      var opts = ids.map(prod).filter(function (p) { return p.type === "corso" || p.type === "presenza"; }).map(function (p) { return '<option value="' + p.id + '">' + esc(p.short) + "</option>"; }).join("");
      return '<h2>Domande a Paola</h2><p class="muted">Un dubbio su una lezione o su un esercizio? Scrivimi qui: ti rispondo io, di solito entro due giorni.</p>' +
        '<form class="ac-card" id="qa-f"><label class="f" for="qa-p">Riguarda</label><select id="qa-p">' + opts + '<option value="">Altro</option></select><label class="f" for="qa-q">La tua domanda</label><textarea id="qa-q" rows="3"></textarea><button class="btn btn-sm">Invia a Paola</button></form>' +
        (mine.length ? mine.map(qaBox).join("") : '<p class="muted">Non hai ancora fatto domande.</p>');
    }
    function meetings(email, ids) {
      var ev = evFor(ids);
      return '<h2>Incontri</h2><p class="muted">Le date dei tuoi corsi e gli incontri per tutte le clienti. Il giorno prima ti arriva un promemoria via email.</p><div class="ac-card">' + (ev.length ? '<ul class="evl">' + ev.map(evRow).join("") + "</ul>" : '<p class="muted">Nessun incontro in programma.</p>') + "</div>" +
        '<div class="ac-card book-c"><div><h3>Vuoi un incontro solo per te?</h3><p class="muted">Un colloquio individuale in studio a Vicenza o su Zoom, per approfondire quello che stai vivendo.</p></div><a class="btn btn-sm" href="contatti.html#prenota">Prenota un colloquio</a></div>';
    }
    function materials(email, ids) {
      var ps = ids.map(prod).filter(function (p) { return (p.mats || []).length || isDone(email, p); });
      return '<h2>Materiali</h2><p class="muted">Schede, slide e attestati dei tuoi percorsi.</p>' + (ps.length ? ps.map(function (p) {
        return '<section class="ac-card"><h3>' + esc(p.short) + '</h3><ul class="mats">' + (p.mats || []).map(function (m) { return "<li><span>" + esc(m) + '</span><button type="button" class="btn btn-sm btn-ghost" data-dl>Scarica</button></li>'; }).join("") +
          (p.type === "corso" ? "<li><span>Attestato di partecipazione</span>" + (isDone(email, p) ? '<a class="btn btn-sm" href="#attestato=' + p.id + '">Apri</a>' : '<span class="pill soft">al termine del corso</span>') + "</li>" : "") + "</ul></section>";
      }).join("") : '<p class="muted">Ancora nessun materiale.</p>');
    }
    function catalog(email, ids) {
      var list = suggest(ids);
      return '<h2>Altri percorsi</h2><p class="muted">Quando vuoi fare un passo in più. Ti iscrivi da qui, con la tua email: il percorso si aggiunge subito alla tua area.</p>' +
        (list.length ? '<div class="cat">' + list.map(function (p) { return '<article class="cat-i"><img src="img/' + esc(p.cover) + '" alt=""><div><small>' + TYPE[p.type] + "</small><h3>" + esc(p.title) + "</h3><p>" + esc(p.desc) + '</p><div class="cat-f"><span class="small muted">Contributo ' + eur(p.price) + '</span><button type="button" class="btn btn-sm" data-join="' + p.id + '">' + (p.type === "corso" || p.type === "presenza" ? "Iscriviti" : "Inizia") + '</button></div></div></article>'; }).join("") + "</div>" : '<p class="muted">Hai già tutti i percorsi disponibili. Nuovi corsi in arrivo ogni mese.</p>') +
        '<div class="modal" id="m-join" role="dialog" aria-modal="true" aria-labelledby="mj-t"><div class="box-m"><button class="x" type="button" aria-label="Chiudi">×</button><h3 id="mj-t">La tua iscrizione</h3><p class="what" style="font-weight:700"></p><p class="small">Ti iscrivi con <b>' + esc(K(email)) + '</b>: il percorso compare subito nella tua area, senza registrarti di nuovo.</p><label class="consent"><input type="checkbox" id="mj-c"> <span>Accetto le <a href="condizioni-vendita.html" target="_blank">condizioni di vendita</a>.</span></label><div class="btn-row"><button type="button" class="btn" id="mj-go">Continua al pagamento</button><button type="button" class="btn btn-ghost" data-x>Annulla</button></div></div></div>';
    }
    function profile(email, ids, u) {
      return '<h2>Profilo</h2><form class="ac-card" id="f-prof"><label class="f" for="p-n">Nome</label><input id="p-n" value="' + esc(u.name) + '">' +
        '<label class="f">Email</label><input value="' + esc(u.email) + '" disabled><p class="small muted">È l\'email delle tue iscrizioni: collega i tuoi percorsi a quest\'area.</p>' +
        '<label class="consent switch"><input type="checkbox" id="p-nl"' + (u.newsletter ? " checked" : "") + '><span><b>Newsletter di Paola</b><br>Una mail al mese con la selezione del mese e i nuovi corsi.</span></label>' +
        '<label class="consent switch"><input type="checkbox" id="p-rm"' + (u.remind !== false ? " checked" : "") + '><span><b>Promemoria degli incontri</b><br>Un\'email il giorno prima di ogni incontro.</span></label>' +
        '<p class="small muted">Le email che riguardano i tuoi corsi (accesso, nuove lezioni, risposte di Paola) arrivano comunque.</p>' +
        '<div class="btn-row"><button class="btn">Salva</button><button type="button" class="btn btn-ghost" id="p-pw">Cambia password</button></div></form>';
    }
    function purchases(email) {
      var ps = paysOf(email);
      return '<h2>Ricevute</h2><div class="ac-card tbl-wrap"><table class="tbl"><thead><tr><th>Data</th><th>Percorso</th><th>Importo</th><th></th></tr></thead><tbody>' +
        ps.map(function (p) { var pr = prod(p.pid); return "<tr><td>" + fdate(p.date) + "</td><td>" + esc(pr ? pr.title : p.pid) + "</td><td>" + eur(p.amount) + '</td><td><button type="button" class="linkbtn" data-rc>Ricevuta</button></td></tr>'; }).join("") + "</tbody></table></div>";
    }

    function addJournal(email, entry) { var k = K(email); db.journal[k] = db.journal[k] || []; db.journal[k].push(entry); save(); }
    function wire(email, u, ids) {
      var pidM = location.hash.match(/^#corso=([\w-]+)$/), pid = pidM ? pidM[1] : null;
      root.querySelectorAll("[data-l]").forEach(function (b) { b.addEventListener("click", function () { sessionStorage.setItem("pt3-les-" + pid, b.dataset.l); render(); }); });
      root.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { TAB = b.dataset.tab; render(); var t = root.querySelector(".ptabs"); if (t) t.scrollIntoView({ block: "nearest" }); }); });
      var res = root.querySelector(".ov-resume"); if (res) res.addEventListener("click", function () { sessionStorage.setItem("pt3-les-" + res.getAttribute("href").slice(7), res.dataset.lesson); });
      var mk = root.querySelector("#mark");
      if (mk) mk.addEventListener("click", function () { var k = K(email), sel = +(sessionStorage.getItem("pt3-les-" + pid) || 0); db.progress[k] = db.progress[k] || {}; var a = db.progress[k][pid] = db.progress[k][pid] || []; var i = a.indexOf(sel); if (i >= 0) a.splice(i, 1); else a.push(sel); save(); render(); });
      var exs = root.querySelector("#ex-s");
      if (exs) exs.addEventListener("click", function () { var t = root.querySelector("#ex-t").value.trim(); if (!t) { toast("Scrivi qualcosa prima di salvare."); return; } var sel = +(sessionStorage.getItem("pt3-les-" + pid) || 0), p = prod(pid); addJournal(email, { date: today(), pid: pid, li: sel, prompt: (p.ex && p.ex[sel]) || "Cosa ti porti via da questa lezione?", text: t, mood: "" }); toast("Salvato nel tuo diario."); render(); });
      var nt = root.querySelector("#nt-t");
      if (nt) nt.addEventListener("input", function () { var k = K(email), sel = +(sessionStorage.getItem("pt3-les-" + pid) || 0); db.notes[k] = db.notes[k] || {}; db.notes[k][pid + "-" + sel] = nt.value; save(); });
      var qs = root.querySelector("#qa-s");
      if (qs) qs.addEventListener("click", function () { var t = root.querySelector("#qa-t").value.trim(); if (!t) return; var sel = +(sessionStorage.getItem("pt3-les-" + pid) || 0); db.qa.push({ id: "q" + Date.now(), email: K(email), name: u.name, pid: pid, li: sel, date: today(), q: t, a: "", adate: "" }); save(); toast("Domanda inviata a Paola."); render(); });
      var qf = root.querySelector("#qa-f");
      if (qf) qf.addEventListener("submit", function (e) { e.preventDefault(); var t = qf.querySelector("#qa-q").value.trim(); if (!t) return; db.qa.push({ id: "q" + Date.now(), email: K(email), name: u.name, pid: qf.querySelector("#qa-p").value, li: -1, date: today(), q: t, a: "", adate: "" }); save(); toast("Domanda inviata a Paola."); render(); });
      var jf = root.querySelector("#jr-f");
      if (jf) { var mood = ""; jf.querySelectorAll("[data-mood]").forEach(function (b) { b.addEventListener("click", function () { mood = b.dataset.mood; jf.querySelectorAll("[data-mood]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }); });
        jf.addEventListener("submit", function (e) { e.preventDefault(); var t = jf.querySelector("#jr-t").value.trim(); if (!t && !mood) return; addJournal(email, { date: today(), pid: "", li: -1, prompt: "Pensiero libero", text: t || "(solo umore)", mood: mood }); toast("Salvato nel tuo diario."); render(); }); }
      root.querySelectorAll("[data-ics]").forEach(function (b) { b.addEventListener("click", function () { ics(db.events.filter(function (e) { return e.id === b.dataset.ics; })[0]); }); });
      root.querySelectorAll("[data-zoom]").forEach(function (b) { b.addEventListener("click", function () { toast("Il link Zoom si attiva 15 minuti prima dell'incontro."); }); });
      root.querySelectorAll("[data-dl]").forEach(function (b) { b.addEventListener("click", function () { toast("Demo: qui si scarica il file."); }); });
      var mj = root.querySelector("#m-join"), joinId = null;
      root.querySelectorAll("[data-join]").forEach(function (b) { b.addEventListener("click", function () { joinId = b.dataset.join; var p = prod(joinId); mj.querySelector(".what").textContent = p.title + " · " + eur(p.price); mj.classList.add("show"); }); });
      if (mj) { var cl = function () { mj.classList.remove("show"); }; mj.querySelector(".x").addEventListener("click", cl); mj.querySelector("[data-x]").addEventListener("click", cl); mj.addEventListener("click", function (e) { if (e.target === mj) cl(); });
        mj.querySelector("#mj-go").addEventListener("click", function () { if (!mj.querySelector("#mj-c").checked) { toast("Accetta le condizioni di vendita per continuare."); return; } var p = prod(joinId); db.payments.unshift({ id: "pi_" + Math.random().toString(36).slice(2, 6).toUpperCase(), date: today(), email: K(email), name: u.name, pid: p.id, amount: p.price, via: "Stripe" }); save(); cl(); toast("Pagamento simulato: " + p.short + " è nella tua area."); setTimeout(function () { location.hash = "#corso=" + p.id; }, 700); }); }
      var fp = root.querySelector("#f-prof");
      if (fp) { fp.addEventListener("submit", function (e) { e.preventDefault(); u.name = fp.querySelector("#p-n").value.trim() || u.name; u.newsletter = fp.querySelector("#p-nl").checked; u.remind = fp.querySelector("#p-rm").checked; save(); toast("Salvato."); render(); });
        fp.querySelector("#p-pw").addEventListener("click", function () { toast("Demo: arriva un'email per cambiare la password."); }); }
      root.querySelectorAll("[data-rc]").forEach(function (b) { b.addEventListener("click", function () { toast("Demo: si apre la ricevuta di Stripe."); }); });
      var nx = root.querySelector("[data-next]"); if (nx) nx.addEventListener("click", function () { toast("Demo: pagina successiva della guida."); });
      var pr = root.querySelector("#print"); if (pr) pr.addEventListener("click", function () { window.print(); });
      var wm = root.querySelector(".wm");
      if (wm) { var mv = function () { wm.style.left = (8 + Math.random() * 55) + "%"; wm.style.top = (10 + Math.random() * 65) + "%"; }; mv(); clearInterval(root._wm); root._wm = setInterval(mv, 7000); }
      root.querySelectorAll("video, audio").forEach(function (m) { m.addEventListener("contextmenu", function (e) { e.preventDefault(); }); });
    }
    function render() { var s = sess(); if (s) dash(s); else guest(); }
    render();
  }

  /* ---------------- gestionale di Paola ---------------- */
  function initAdmin() {
    var root = document.getElementById("gx-root"); if (!root) return;
    var SECT = [["panoramica", "Panoramica"], ["corsi", "Corsi e contenuti"], ["clienti", "Clienti"], ["domande", "Domande"], ["bacheca", "Bacheca e incontri"], ["newsletter", "Newsletter"], ["selezione", "Selezione del mese"], ["pagamenti", "Pagamenti"]];
    window.addEventListener("hashchange", render);
    function pill(t, c) { return '<span class="gp ' + (c || "") + '">' + t + "</span>"; }
    var ST = { riservato: ["Riservato alle clienti", "info"], pubblicato: ["Pubblicato", "ok"], programmato: ["Programmato", "info"], bozza: ["Bozza", "warn"], attesa: ["Da ricevere da Paola", "mute"] };
    function login() {
      root.className = "gx-login";
      root.innerHTML = '<form class="gx-lcard" id="gl"><img src="img/logo-paola.png" alt="" width="70"><h1>Gestionale</h1><p class="muted">Accesso riservato a Paola</p>' +
        '<label for="ge">Email</label><input id="ge" type="email" value="dott.p.torrieri@gmail.com"><label for="gpw">Password</label><input id="gpw" type="password" value="demodemo">' +
        '<button class="gb">Entra</button><p class="small muted">Demo: premi Entra. In produzione Paola entra con la sua email, la sua password e un codice di verifica sul telefono.</p><p class="small"><a href="index.html">Torna al sito</a></p></form>';
      root.querySelector("#gl").addEventListener("submit", function (e) { e.preventDefault(); put(AKEY, "1", true); render(); });
    }
    function shell(cur, body) {
      root.className = "gx";
      root.innerHTML = '<aside class="gx-side"><a class="gx-brand" href="#panoramica"><img src="img/logo-paola.png" alt=""><span>Paola Torrieri<small>Gestionale</small></span></a><nav>' +
        SECT.map(function (s) { return '<a href="#' + s[0] + '"' + (s[0] === cur ? ' aria-current="page"' : "") + ">" + s[1] + "</a>"; }).join("") +
        '</nav><div class="gx-foot"><a href="index.html" target="_blank" rel="noopener">Apri il sito ↗</a><a href="area-clienti.html" target="_blank" rel="noopener">Apri l\'area clienti ↗</a><button type="button" id="g-reset">Ripristina dati demo</button><button type="button" id="g-out">Esci</button></div></aside>' +
        '<main class="gx-main"><div class="gx-top"><h1>' + SECT.filter(function (s) { return s[0] === cur; })[0][1] + '</h1><span class="gx-demo">Demo · dati di esempio, salvati solo in questo browser</span></div>' + body + "</main>";
      root.querySelector("#g-out").addEventListener("click", function () { put(AKEY, null, true); render(); });
      root.querySelector("#g-reset").addEventListener("click", function () { db = clone(SEED); save(); toast("Dati demo ripristinati."); render(); });
    }
    function clientsRows() {
      var map = {};
      db.payments.forEach(function (p) { var k = canon(p.email); map[k] = map[k] || { email: k, name: p.name }; });
      db.grants.forEach(function (g) { map[g.email] = map[g.email] || { email: g.email, name: g.name || g.email }; });
      return Object.keys(map).map(function (k) { var c = map[k], u = user(k); c.user = u; c.ids = owned(k); return c; });
    }
    function accPill(u) { return !u ? pill("Non ancora registrata", "warn") : (u.confirmed ? pill("Registrata", "ok") : pill("Email da confermare", "info")); }

    function vPanoramica() {
      var cl = clientsRows(), reg = cl.filter(function (c) { return c.user && c.user.confirmed; }).length, wait = cl.filter(function (c) { return !c.user; });
      var mk = today().slice(0, 7), inc = db.payments.filter(function (p) { return p.date.slice(0, 7) === mk; }).reduce(function (a, p) { return a + p.amount; }, 0);
      var nm = month("2027-01"), todo = [];
      var open = db.qa.filter(function (q) { return !q.a; }).length;
      if (open) todo.unshift(open + (open === 1 ? " domanda" : " domande") + " delle clienti da leggere. <a href=\"#domande\">Rispondi</a>");
      wait.forEach(function (c) { todo.push(esc(c.name) + " ha pagato ma non ha ancora creato l'accesso. <a href=\"#clienti\">Reinvia l'invito</a>"); });
      if (nm && filled(nm) < 5) todo.push("Selezione di gennaio: mancano " + (5 - filled(nm)) + " voci. <a href=\"#selezione\">Completala</a>");
      todo.push("Calendario 2027 da ricevere da Paola: da febbraio i mesi sono vuoti. <a href=\"#selezione\">Vedi il calendario</a>");
      db.products.forEach(function (p) { if (p.type === "corso" && p.lessons.some(function (l) { return !l.video; })) todo.push("Corso \"" + esc(p.short) + "\": ci sono lezioni senza video. <a href=\"#corsi\">Carica i video</a>"); });
      return '<div class="gx-stats"><div><b>' + reg + "</b><span>clienti con accesso all'area</span></div><div><b>" + wait.length + "</b><span>hanno pagato, non ancora registrate</span></div><div><b>" + nlList().length + "</b><span>iscritte alla newsletter</span></div><div><b>" + eur(inc) + "</b><span>incassi di " + MESI[new Date().getMonth()] + "</span></div></div>" +
        '<div class="gx-two"><section class="gx-box"><h2>Da fare</h2><ul class="gx-todo">' + todo.map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ul></section><section class="gx-box"><h2>Ultimi pagamenti</h2><ul class="gx-feed">' +
        db.payments.slice(0, 5).map(function (p) { var pr = prod(p.pid); return "<li><b>" + esc(p.name) + "</b><small>" + esc(pr ? pr.short : "") + "</small><span>" + fdate(p.date) + " · " + eur(p.amount) + "</span></li>"; }).join("") + "</ul></section></div>";
    }

    var editing = null;
    function vCorsi() {
      var rows = db.products.map(function (p) {
        var n = clientsRows().filter(function (c) { return c.ids.indexOf(p.id) >= 0; }).length, vids = (p.lessons || []).filter(function (l) { return l.video; }).length;
        var cont = p.type === "corso" ? vids + " / " + p.lessons.length + " video" : (p.type === "pacchetto" ? "contiene " + (p.includes || []).length + " contenuti" : (p.type === "presenza" ? "materiali" : "1 file"));
        return '<tr><td><img class="th" src="img/' + esc(p.cover) + '" alt=""></td><td><b>' + esc(p.title) + '</b><br><small class="muted">' + TYPE[p.type] + "</small></td><td>" + eur(p.price) + "</td><td>" + cont + "</td><td>" + n + "</td><td>" + pill(ST[p.status][0], ST[p.status][1]) + '</td><td><button type="button" class="gl" data-ed="' + p.id + '">Modifica</button></td></tr>';
      }).join("");
      var form = editing ? editForm(editing === "new" ? { id: "", type: "corso", title: "", short: "", price: 0, cover: "luce.jpg", status: "bozza", desc: "", lessons: [], gift: [] } : prod(editing)) : "";
      return '<div class="gx-bar"><p class="muted">Ogni contenuto si vende dal sito con Stripe. Chi paga lo trova nella sua area clienti.</p><button type="button" class="gb" id="c-new">+ Nuovo corso o contenuto</button></div>' + form +
        '<div class="gx-box tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Titolo</th><th>Prezzo</th><th>Contenuti</th><th>Clienti</th><th>Stato</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        '<div class="gx-note"><b>Video protetti.</b> I video si caricano qui e vanno su una piattaforma di streaming protetta: si guardano solo dentro l\'area clienti, da chi ha acquistato, senza pulsante di download e con link che scadono. Sul video compare in trasparenza l\'email di chi guarda, per scoraggiare chi volesse registrarlo e condividerlo.</div>';
    }
    function editForm(p) {
      var types = ["corso", "presenza", "meditazione", "guida", "libro"].map(function (t) { return '<option value="' + t + '"' + (p.type === t ? " selected" : "") + ">" + TYPE[t] + "</option>"; }).join("");
      var les = (p.lessons || []).map(function (l, i) { return '<li data-i="' + i + '"><input class="lt" value="' + esc(l.t) + '" aria-label="Titolo lezione ' + (i + 1) + '"><input class="ld" value="' + esc(l.dur) + '" aria-label="Durata" placeholder="Durata"><span class="vs">' + (l.video ? pill("Video caricato", "ok") : '<label class="up">Carica video<input type="file" accept="video/*" hidden></label>') + '</span><span class="prog"><i></i></span></li>'; }).join("");
      return '<form class="gx-box gx-form" id="c-form"><h2>' + (p.id ? "Modifica: " + esc(p.short) : "Nuovo contenuto") + '</h2><div class="g2">' +
        '<label>Titolo<input id="cf-t" value="' + esc(p.title) + '" required></label><label>Nome breve<input id="cf-s" value="' + esc(p.short) + '" placeholder="Come appare nelle schede"></label>' +
        "<label>Tipo<select id=\"cf-y\">" + types + '</select></label><label>Prezzo (€)<input id="cf-p" type="number" min="0" step="1" value="' + p.price + '"></label>' +
        '<label class="full">Descrizione breve<textarea id="cf-d" rows="2">' + esc(p.desc) + '</textarea></label><label>Copertina<input type="file" accept="image/*"></label>' +
        '<label>Stato<select id="cf-st"><option value="bozza"' + (p.status === "bozza" ? " selected" : "") + '>Bozza (non visibile)</option><option value="pubblicato"' + (p.status === "pubblicato" ? " selected" : "") + ">Pubblicato sul sito</option></select></label></div>" +
        (p.type === "corso" || !p.id ? '<h3>Lezioni</h3><ol class="les">' + les + '</ol><button type="button" class="gl" id="cf-add">+ Aggiungi lezione</button>' : (p.type === "presenza" ? "<h3>Materiali</h3><p class=\"small muted\">Programma, schede e attestato da caricare dopo l'incontro.</p>" : '<h3>File</h3><label class="up">Carica il file (PDF o audio)<input type="file" hidden></label>')) +
        '<p class="small muted">Download sempre disattivato per i video. Per guide e libri decidi tu se lasciarli solo in lettura.</p><div class="gx-actions"><button class="gb">Salva</button><button type="button" class="gl" id="cf-x">Annulla</button></div></form>';
    }
    function wireCorsi() {
      root.querySelector("#c-new").addEventListener("click", function () { editing = "new"; render(); });
      root.querySelectorAll("[data-ed]").forEach(function (b) { b.addEventListener("click", function () { editing = b.dataset.ed; render(); window.scrollTo({ top: 0 }); }); });
      var f = root.querySelector("#c-form"); if (!f) return;
      var p = editing === "new" ? null : prod(editing), tmp = p ? clone(p.lessons) : [];
      function collect() { f.querySelectorAll(".les li").forEach(function (li, i) { tmp[i] = tmp[i] || { t: "", dur: "", video: false }; tmp[i].t = li.querySelector(".lt").value; tmp[i].dur = li.querySelector(".ld").value; }); }
      var add = f.querySelector("#cf-add");
      if (add) add.addEventListener("click", function () { var ol = f.querySelector(".les"), i = ol.children.length; tmp.push({ t: "", dur: "", video: false }); var li = document.createElement("li"); li.dataset.i = i; li.innerHTML = '<input class="lt" placeholder="Titolo della lezione" aria-label="Titolo lezione"><input class="ld" placeholder="Durata" aria-label="Durata"><span class="vs"><label class="up">Carica video<input type="file" accept="video/*" hidden></label></span><span class="prog"><i></i></span>'; ol.appendChild(li); wireUp(li); li.querySelector(".lt").focus(); });
      function wireUp(li) {
        var inp = li.querySelector("input[type=file]"); if (!inp) return;
        inp.addEventListener("change", function () { if (!inp.files.length) return; var pr = li.querySelector(".prog"), bar = pr.querySelector("i"), w = 0; pr.classList.add("on");
          var t = setInterval(function () { w += 9 + Math.random() * 14; bar.style.width = Math.min(100, w) + "%"; if (w >= 100) { clearInterval(t); pr.classList.remove("on"); var i = +li.dataset.i; tmp[i] = tmp[i] || { t: "", dur: "", video: false }; tmp[i].video = true; li.querySelector(".vs").innerHTML = pill("Video caricato", "ok"); toast("Video caricato e protetto (demo)."); } }, 220); });
      }
      f.querySelectorAll(".les li").forEach(wireUp);
      f.querySelector("#cf-x").addEventListener("click", function () { editing = null; render(); });
      f.addEventListener("submit", function (e) {
        e.preventDefault(); collect();
        var o = p || { id: "x-" + Date.now().toString(36), gift: [], lessons: [], cover: "luce.jpg" };
        o.title = f.querySelector("#cf-t").value.trim() || "Senza titolo"; o.short = f.querySelector("#cf-s").value.trim() || o.title.split(":")[0];
        o.type = f.querySelector("#cf-y").value; o.price = +f.querySelector("#cf-p").value || 0; o.desc = f.querySelector("#cf-d").value; o.status = f.querySelector("#cf-st").value;
        o.lessons = tmp.filter(function (l) { return l.t; });
        if (!p) db.products.push(o); save(); editing = null; toast("Salvato."); render();
      });
    }

    var cliOpen = null;
    function vClienti() {
      var cl = clientsRows();
      var rows = cl.map(function (c) {
        var u = c.user, act = !u ? '<button type="button" class="gl" data-inv="' + esc(c.email) + '">Reinvia invito</button>' : "";
        var extra = cliOpen === c.email ? '<tr class="sub"><td colspan="6"><form class="gx-inline" data-grant="' + esc(c.email) + '"><label>Dai accesso a<select>' + db.products.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short) + "</option>"; }).join("") + '</select></label><button class="gb">Dai accesso</button></form>' +
          '<form class="gx-inline" data-alias="' + esc(c.email) + '"><label>Ha pagato con un\'altra email? Collegala<input type="email" placeholder="altra@email.it" required></label><button class="gl">Collega</button></form></td></tr>' : "";
        return "<tr><td><b>" + esc(c.name) + '</b></td><td>' + esc(c.email) + "</td><td>" + accPill(u) + "</td><td>" + (u && u.newsletter ? pill("Sì", "ok") : pill("No", "mute")) + "</td><td>" + c.ids.map(function (id) { return esc(prod(id).short); }).join(", ") + '</td><td class="nw">' + act + '<button type="button" class="gl" data-more="' + esc(c.email) + '">' + (cliOpen === c.email ? "Chiudi" : "Altro") + "</button></td></tr>" + extra;
      }).join("");
      return '<div class="gx-bar"><p class="muted">Una riga per cliente. Il collegamento tra pagamento e area clienti è <b>l\'email</b>: chi paga riceve un invito e si registra con la stessa email.</p><button type="button" class="gb" id="cl-new">+ Aggiungi cliente a mano</button></div>' +
        (cliOpen === "new" ? '<form class="gx-box gx-form" id="cl-form"><h2>Cliente che ha pagato in altro modo</h2><p class="small muted">Per esempio bonifico o contanti a un incontro: gli arriva l\'invito per l\'area clienti.</p><div class="g2"><label>Nome e cognome<input id="cn-n" required></label><label>Email<input id="cn-e" type="email" required></label><label>Contenuto<select id="cn-p">' + db.products.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short) + "</option>"; }).join("") + '</select></label><label>Pagato con<select id="cn-v"><option>Bonifico</option><option>Contanti</option><option>Omaggio</option></select></label></div><div class="gx-actions"><button class="gb">Aggiungi e invia invito</button><button type="button" class="gl" id="cn-x">Annulla</button></div></form>' : "") +
        '<div class="gx-box tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>Email del pagamento</th><th>Area clienti</th><th>Newsletter</th><th>Contenuti</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        '<div class="gx-note">La casella della newsletter la spunta la cliente quando si registra, e può cambiarla dal suo profilo. Senza consenso riceve solo le email di servizio dei suoi corsi.</div>';
    }
    function wireClienti() {
      root.querySelectorAll("[data-inv]").forEach(function (b) { b.addEventListener("click", function () { toast("Invito reinviato a " + b.dataset.inv + " (demo)."); }); });
      root.querySelectorAll("[data-more]").forEach(function (b) { b.addEventListener("click", function () { cliOpen = cliOpen === b.dataset.more ? null : b.dataset.more; render(); }); });
      root.querySelectorAll("[data-grant]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); db.grants.push({ email: f.dataset.grant, pid: f.querySelector("select").value }); save(); toast("Accesso dato."); render(); }); });
      root.querySelectorAll("[data-alias]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); var a = norm(f.querySelector("input").value); if (!a) return; db.aliases.push({ from: a, to: f.dataset.alias }); save(); toast(a + " collegata."); render(); }); });
      var nb = root.querySelector("#cl-new"); nb.addEventListener("click", function () { cliOpen = "new"; render(); });
      var cf = root.querySelector("#cl-form");
      if (cf) { cf.querySelector("#cn-x").addEventListener("click", function () { cliOpen = null; render(); });
        cf.addEventListener("submit", function (e) { e.preventDefault(); var em = norm(cf.querySelector("#cn-e").value), pid = cf.querySelector("#cn-p").value, pr = prod(pid);
          db.payments.unshift({ id: "man_" + Date.now().toString(36).slice(-4), date: today(), email: em, name: cf.querySelector("#cn-n").value, pid: pid, amount: cf.querySelector("#cn-v").value === "Omaggio" ? 0 : pr.price, via: cf.querySelector("#cn-v").value }); save(); cliOpen = null; toast("Cliente aggiunta, invito inviato (demo)."); render(); }); }
    }

    var draft = null;
    function audiences() {
      var a = [{ v: "all", t: "Tutte le iscritte alla newsletter", n: nlList().length }];
      db.products.filter(function (p) { return p.type === "corso" || p.type === "presenza"; }).forEach(function (p) {
        var n = clientsRows().filter(function (c) { return c.ids.indexOf(p.id) >= 0 && c.user && c.user.newsletter; }).length;
        a.push({ v: p.id, t: "Iscritte a " + p.short + " (con consenso)", n: n });
      });
      return a;
    }
    function vNews() {
      var d = draft || { aud: "all", sub: "", body: "" }, au = audiences();
      var cur = au.filter(function (a) { return a.v === d.aud; })[0] || au[0];
      return '<div class="gx-two wide"><form class="gx-box gx-form" id="nl-f"><h2>Nuova newsletter</h2><label>A chi<select id="nl-a">' + au.map(function (a) { return '<option value="' + a.v + '"' + (a.v === d.aud ? " selected" : "") + ">" + esc(a.t) + " · " + a.n + "</option>"; }).join("") + "</select></label>" +
        '<label>Oggetto<input id="nl-s" value="' + esc(d.sub) + '" placeholder="Es. La selezione di gennaio"></label><label>Testo<textarea id="nl-b" rows="9" placeholder="Scrivi qui il messaggio...">' + esc(d.body) + "</textarea></label>" +
        '<div class="gx-actions"><button type="button" class="gl" id="nl-sel">Usa la selezione del mese</button><button type="button" class="gl" id="nl-test">Invia una prova a me</button></div>' +
        '<div class="gx-actions"><button class="gb" data-mode="now">Invia ora a ' + cur.n + '</button><button type="button" class="gl" id="nl-plan">Programma per il 1° del mese</button></div></form>' +
        '<section class="gx-box"><h2>Anteprima</h2><div class="mail-prev"><div class="mh"><img src="img/logo-paola.png" alt=""><span>Paola Torrieri</span></div><h3 id="pv-s">' + esc(d.sub || "Oggetto della newsletter") + '</h3><div id="pv-b">' + esc(d.body || "Il testo comparirà qui.").replace(/\n/g, "<br>") + '</div><p class="unsub">Ricevi questa email perché ti sei iscritta alla newsletter. <u>Disiscriviti</u></p></div></section></div>' +
        '<div class="gx-box tbl-wrap"><h2>Newsletter inviate</h2><table class="tbl"><thead><tr><th>Data</th><th>Oggetto</th><th>A chi</th><th>Destinatari</th><th>Aperture</th></tr></thead><tbody>' +
        db.news.map(function (n) { return "<tr><td>" + fdate(n.date) + "</td><td>" + esc(n.subject) + "</td><td>" + esc(n.target) + "</td><td>" + n.n + "</td><td>" + esc(n.opens) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
        '<div class="gx-note">Partono solo a chi ha dato il consenso, e in ogni email c\'è il link per disiscriversi. Le iscritte arrivano da due posti: il modulo newsletter del sito e la casella spuntata in fase di registrazione all\'area clienti.</div>';
    }
    function wireNews() {
      var f = root.querySelector("#nl-f"), s = f.querySelector("#nl-s"), b = f.querySelector("#nl-b"), a = f.querySelector("#nl-a");
      function keep() { draft = { aud: a.value, sub: s.value, body: b.value }; root.querySelector("#pv-s").textContent = s.value || "Oggetto della newsletter"; root.querySelector("#pv-b").innerHTML = esc(b.value || "Il testo comparirà qui.").replace(/\n/g, "<br>"); }
      s.addEventListener("input", keep); b.addEventListener("input", keep); a.addEventListener("change", function () { keep(); render(); });
      f.querySelector("#nl-sel").addEventListener("click", function () {
        var m = month(curKey()), nx = db.months.filter(function (x) { return x.key > curKey() && filled(x); })[0] || m, c = nx.corso.pid && prod(nx.corso.pid), md = nx.medit.pid && prod(nx.medit.pid);
        s.value = "La selezione di " + MESI[+nx.key.split("-")[1] - 1] + (nx.theme ? ": " + nx.theme.toLowerCase() : "");
        b.value = "Ciao,\n" + (nx.quote ? nx.quote + "\n" : "") + "\nEcco la selezione di questo mese:\n" + (nx.olio.t ? "- Olio: " + nx.olio.t + "\n" : "") + (c ? "- Corso: " + c.short + "\n" : "") + (md ? "- Meditazione: " + md.short + "\n" : "") + (nx.lettura.t ? "- Lettura: " + nx.lettura.t + "\n" : "") + (nx.rituale.t ? "- Rituale: " + nx.rituale.t + "\n" : "") + "\nUn abbraccio,\nPaola";
        keep();
      });
      f.querySelector("#nl-test").addEventListener("click", function () { toast("Prova inviata a dott.p.torrieri@gmail.com (demo)."); });
      f.querySelector("#nl-plan").addEventListener("click", function () { if (!s.value) { toast("Scrivi prima l'oggetto."); return; } toast("Programmata per il 1° del mese (demo)."); });
      f.addEventListener("submit", function (e) { e.preventDefault(); if (!s.value || !b.value) { toast("Scrivi oggetto e testo."); return; }
        var au = audiences().filter(function (x) { return x.v === a.value; })[0];
        db.news.unshift({ date: today(), subject: s.value, target: au.t.split(" · ")[0], n: au.n, opens: "appena inviata" }); save(); draft = null; toast("Newsletter inviata a " + au.n + " persone (demo)."); render(); });
    }

    var selEdit = null;
    function vSel() {
      var cards = db.months.map(function (m) {
        var st = ST[m.status] || ST.attesa;
        return '<button type="button" class="gx-month' + (selEdit === m.key ? " on" : "") + '" data-mk="' + m.key + '"><span class="ml">' + mlabel(m.key) + "</span><b>" + (m.theme ? esc(m.theme) : '<i class="muted">Tema da definire</i>') + "</b>" + pill(st[0], st[1]) + '<span class="small muted">' + filled(m) + " di 5 voci</span></button>";
      }).join("");
      var ed = selEdit ? selForm(month(selEdit)) : "";
      return '<div class="gx-note top"><b>Il calendario lo prepara Paola.</b> Quando ci manda il calendario dell\'anno lo inseriamo qui mese per mese (oppure lo importiamo dal file). Il giorno 1 di ogni mese la selezione va online da sola sul sito e in Home, e la newsletter del mese può partire con gli stessi contenuti.</div>' +
        '<div class="gx-bar"><p class="muted">Dicembre è online, gennaio è programmato, gli altri mesi aspettano il calendario.</p><button type="button" class="gl" id="s-imp">Importa calendario (Excel)</button></div>' +
        '<div class="gx-months">' + cards + "</div>" + ed;
    }
    function selForm(m) {
      var cs = db.products.filter(function (p) { return p.type === "corso" || p.type === "presenza"; }), ms = db.products.filter(function (p) { return p.type === "meditazione" || p.type === "guida"; });
      function opt(list, v) { return '<option value="">Nessuno</option>' + list.map(function (p) { return '<option value="' + p.id + '"' + (p.id === v ? " selected" : "") + ">" + esc(p.short) + "</option>"; }).join(""); }
      function pair(k, lab) { return '<fieldset><legend>' + lab + '</legend><input data-k="' + k + '.t" value="' + esc(m[k].t) + '" placeholder="Nome"><textarea data-k="' + k + '.d" rows="2" placeholder="Due righe di Paola">' + esc(m[k].d) + "</textarea></fieldset>"; }
      return '<form class="gx-box gx-form" id="s-form"><h2>' + mlabel(m.key) + '</h2><div class="g2"><label>Tema del mese<input data-k="theme" value="' + esc(m.theme) + '" placeholder="Es. Nuovi inizi"></label>' +
        '<label>Stato<select data-k="status"><option value="attesa"' + (m.status === "attesa" ? " selected" : "") + '>Da ricevere da Paola</option><option value="bozza"' + (m.status === "bozza" ? " selected" : "") + '>Bozza</option><option value="programmato"' + (m.status === "programmato" ? " selected" : "") + ">Programmato (online il 1° del mese)</option><option value=\"pubblicato\"" + (m.status === "pubblicato" ? " selected" : "") + '>Pubblicato</option></select></label>' +
        '<label class="full">Il pensiero di Paola<textarea data-k="quote" rows="2">' + esc(m.quote) + "</textarea></label></div>" +
        '<div class="g2">' + pair("olio", "Olio del mese") + '<fieldset><legend>Corso del mese</legend><select data-k="corso.pid">' + opt(cs, m.corso.pid) + '</select><textarea data-k="corso.d" rows="2" placeholder="Perché lo consigli questo mese">' + esc(m.corso.d) + "</textarea></fieldset>" +
        '<fieldset><legend>Meditazione del mese</legend><select data-k="medit.pid">' + opt(ms, m.medit.pid) + '</select><textarea data-k="medit.d" rows="2">' + esc(m.medit.d) + "</textarea></fieldset>" + pair("lettura", "Lettura del mese") + pair("rituale", "Rituale del mese") +
        '<fieldset><legend>Newsletter</legend><label class="chk"><input type="checkbox" data-k="nl"' + (m.nl ? " checked" : "") + "> Prepara la newsletter del mese con questi contenuti</label></fieldset></div>" +
        '<div class="gx-actions"><button class="gb">Salva</button><a class="gl" href="selezione-del-mese.html?m=' + m.key + '" target="_blank" rel="noopener">Anteprima sul sito ↗</a><button type="button" class="gl" id="s-x">Chiudi</button></div></form>';
    }
    function wireSel() {
      root.querySelectorAll("[data-mk]").forEach(function (b) { b.addEventListener("click", function () { selEdit = selEdit === b.dataset.mk ? null : b.dataset.mk; render(); var f = root.querySelector("#s-form"); if (f) f.scrollIntoView({ block: "start" }); }); });
      root.querySelector("#s-imp").addEventListener("click", function () { toast("Demo: qui si carica il file del calendario e i mesi si compilano da soli."); });
      var f = root.querySelector("#s-form"); if (!f) return;
      f.querySelector("#s-x").addEventListener("click", function () { selEdit = null; render(); });
      f.addEventListener("submit", function (e) { e.preventDefault(); var m = month(selEdit);
        f.querySelectorAll("[data-k]").forEach(function (el) { var k = el.dataset.k.split("."), v = el.type === "checkbox" ? el.checked : el.value; if (k.length === 2) m[k[0]][k[1]] = v; else m[k[0]] = v; });
        save(); toast("Salvato."); render(); });
    }

    function vDomande() {
      var list = db.qa.slice().sort(function (a, b) { return (a.a ? 1 : 0) - (b.a ? 1 : 0) || (a.date < b.date ? 1 : -1); });
      return '<div class="gx-note top">Le domande arrivano dalle lezioni dell\'area clienti. Rispondi qui: la cliente vede la risposta nella sua area e riceve un\'email.</div>' +
        list.map(function (q) { var p = prod(q.pid);
          return '<section class="gx-box gx-q"><div class="gx-qh"><b>' + esc(q.name) + '</b><span class="muted small">' + fdate(q.date) + (p ? " · " + esc(p.short) + (q.li >= 0 ? ", lezione " + (q.li + 1) : "") : "") + "</span>" + (q.a ? pill("Risposta inviata", "ok") : pill("Da rispondere", "warn")) + "</div><p>" + esc(q.q) + "</p>" +
            (q.a ? '<div class="gx-ans"><small>La tua risposta, ' + fdate(q.adate) + "</small><p>" + esc(q.a) + "</p></div>" : '<form class="gx-form" data-ans="' + q.id + '"><textarea rows="3" placeholder="Scrivi la risposta..." required></textarea><div class="gx-actions"><button class="gb">Invia la risposta</button></div></form>') + "</section>"; }).join("");
    }
    function wireDomande() {
      root.querySelectorAll("[data-ans]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); var t = f.querySelector("textarea").value.trim(); if (!t) return; var q = db.qa.filter(function (x) { return x.id === f.dataset.ans; })[0]; q.a = t; q.adate = today(); q.seen = false; save(); toast("Risposta inviata (demo)."); render(); }); });
    }
    function vBacheca() {
      var opts = '<option value="*">Tutte le clienti</option>' + db.products.filter(function (p) { return p.type === "corso" || p.type === "presenza"; }).map(function (p) { return '<option value="' + p.id + '">Iscritte a ' + esc(p.short) + "</option>"; }).join("");
      function who(pid) { return pid === "*" ? "Tutte le clienti" : "Iscritte a " + esc((prod(pid) || {}).short || ""); }
      return '<div class="gx-two wide"><form class="gx-box gx-form" id="bd-f"><h2>Nuovo messaggio in bacheca</h2><label>Per chi<select id="bd-p">' + opts + '</select></label><label>Titolo<input id="bd-t" required></label><label>Messaggio<textarea id="bd-b" rows="4" required></textarea></label><label class="chk"><input type="checkbox" checked> Avvisa anche via email</label><div class="gx-actions"><button class="gb">Pubblica</button></div></form>' +
        '<form class="gx-box gx-form" id="ev-f"><h2>Nuovo incontro</h2><label>Per chi<select id="ev-p">' + opts + '</select></label><label>Titolo<input id="ev-t" required></label><div class="g2"><label>Data<input id="ev-d" type="date" required></label><label>Ora<input id="ev-h" type="time" required value="20:30"></label></div><label>Dove<select id="ev-w"><option>Zoom</option><option>Studio di Vicenza</option></select></label><p class="small muted">Con Zoom il link si crea da solo e le clienti ricevono il promemoria il giorno prima.</p><div class="gx-actions"><button class="gb">Aggiungi incontro</button></div></form></div>' +
        '<div class="gx-two wide"><section class="gx-box"><h2>Bacheca</h2><ul class="gx-feed">' + db.board.map(function (b) { return "<li><b>" + esc(b.t) + "</b><small>" + who(b.pid) + "</small><span>" + fdate(b.date) + "</span></li>"; }).join("") + '</ul></section><section class="gx-box"><h2>Prossimi incontri</h2><ul class="gx-feed">' +
        db.events.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (e) { return "<li><b>" + esc(e.t) + "</b><small>" + who(e.pid) + " · " + esc(e.where) + "</small><span>" + fdate(e.date) + " " + esc(e.time) + "</span></li>"; }).join("") + "</ul></section></div>";
    }
    function wireBacheca() {
      var bf = root.querySelector("#bd-f"), ef = root.querySelector("#ev-f");
      bf.addEventListener("submit", function (e) { e.preventDefault(); db.board.unshift({ date: today(), pid: bf.querySelector("#bd-p").value, t: bf.querySelector("#bd-t").value, body: bf.querySelector("#bd-b").value }); save(); toast("Pubblicato nell'area clienti."); render(); });
      ef.addEventListener("submit", function (e) { e.preventDefault(); db.events.push({ id: "e" + Date.now(), pid: ef.querySelector("#ev-p").value, t: ef.querySelector("#ev-t").value, date: ef.querySelector("#ev-d").value, time: ef.querySelector("#ev-h").value, where: ef.querySelector("#ev-w").value }); save(); toast("Incontro aggiunto."); render(); });
    }

    function vPag() {
      return '<div class="gx-box tbl-wrap"><table class="tbl"><thead><tr><th>Data</th><th>Cliente</th><th>Email</th><th>Contenuto</th><th>Importo</th><th>Metodo</th><th>Area clienti</th></tr></thead><tbody>' +
        db.payments.map(function (p) { var pr = prod(p.pid); return "<tr><td>" + fdate(p.date) + "</td><td>" + esc(p.name) + "</td><td>" + esc(p.email) + "</td><td>" + esc(pr ? pr.short : p.pid) + "</td><td>" + eur(p.amount) + "</td><td>" + esc(p.via) + "</td><td>" + accPill(user(p.email)) + "</td></tr>"; }).join("") +
        '</tbody></table></div><div class="gx-note">I pagamenti con carta arrivano da soli da Stripe: ogni pagamento apre l\'accesso al contenuto per quell\'email e manda l\'invito a registrarsi. Ricevute e rimborsi restano su Stripe.</div>';
    }

    function render() {
      if (get(AKEY, true) !== "1") return login();
      var h = location.hash.replace("#", ""); if (!SECT.some(function (s) { return s[0] === h; })) h = "panoramica";
      var V = { panoramica: vPanoramica, corsi: vCorsi, clienti: vClienti, domande: vDomande, bacheca: vBacheca, newsletter: vNews, selezione: vSel, pagamenti: vPag };
      shell(h, V[h]());
      if (h === "corsi") wireCorsi(); if (h === "clienti") wireClienti(); if (h === "newsletter") wireNews(); if (h === "selezione") wireSel(); if (h === "domande") wireDomande(); if (h === "bacheca") wireBacheca();
    }
    render();
  }

  /* pop up area clienti: come su studiodigitalitalia.it, una volta ogni 3 giorni, dopo 25 secondi o a metà pagina */
  function initPop() {
    var p = document.getElementById("ptPop"); if (!p || document.getElementById("ac-root")) return;
    var force = /[?&]pop=1/.test(location.search), last = +(get("pt3-pop") || 0);
    var s = get(SKEY, true), u = s && user(s);
    if (u) { var l = db.lastLesson[canon(u.email)], lp = l && prod(l.pid);
      p.querySelector(".tg").textContent = "La tua area"; p.querySelector("h4").textContent = "Bentornata " + u.name;
      p.querySelector(".bd p").textContent = lp ? "Riprendi " + lp.short + " dalla lezione " + (l.li + 1) + ", e guarda cosa c'è di nuovo in bacheca." : "Guarda cosa c'è di nuovo nella tua area.";
      p.querySelector(".ac a").textContent = "Torna alla tua area"; p.querySelector(".ac a").setAttribute("href", "area-clienti.html#panoramica"); }
    function saveT() { put("pt3-pop", String(Date.now())); }
    function hide() { p.hidden = true; saveT(); }
    p.querySelector(".cl").onclick = hide; p.querySelector(".no").onclick = hide; p.querySelector(".ac a").addEventListener("click", saveT);
    var done = false; function show() { if (done || document.body.classList.contains("noscroll")) return; done = true; p.hidden = false; }
    if (force) { setTimeout(show, 1200); return; }
    if (Date.now() - last > 3 * 864e5) { setTimeout(show, 25000);
      window.addEventListener("scroll", function f() { var h = document.documentElement; if (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight) > 0.55) { window.removeEventListener("scroll", f); setTimeout(show, 1200); } }, { passive: true }); }
  }

  /* filtro testimonianze */
  function initRev() {
    document.querySelectorAll(".rv-scroll").forEach(function (w) {
      var row = w.querySelector(".rv-row"), pv = w.querySelector(".prev"), nx = w.querySelector(".next");
      function upd() { pv.disabled = row.scrollLeft < 10; nx.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 10; }
      pv.addEventListener("click", function () { row.scrollBy({ left: -330, behavior: "smooth" }); });
      nx.addEventListener("click", function () { row.scrollBy({ left: 330, behavior: "smooth" }); });
      row.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
    });
    var f = document.querySelector(".rv-filters"); if (!f) return;
    f.querySelectorAll("[data-rf]").forEach(function (b) { b.addEventListener("click", function () {
      f.querySelectorAll("[data-rf]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      document.querySelectorAll(".rv-wall .rv").forEach(function (r) { r.hidden = b.dataset.rf !== "all" && r.dataset.cat !== b.dataset.rf; });
    }); });
  }

  /* sfondi della Home: 5 versioni dello studio generate con Higgsfield (demo: immagini caricate dal loro archivio) */
  var BGS = ["https://d8j0ntlcm91z4.cloudfront.net/user_3Fp93g3AABsPKODQxzIxBVAjWHa/hf_20261220_204801_4c6b3cc6-ba5f-4a27-931f-272f30630ed1.f0a202156185da02b2c9371fa5ae735e630ad5f375a84d5a3724d3b110acbd92.png","https://d8j0ntlcm91z4.cloudfront.net/user_3Fp93g3AABsPKODQxzIxBVAjWHa/hf_20261220_204726_25621c8f-cf0c-4c94-8800-cc7357764a58.55bdd00daf83f74652451b5725a1404a4a9c1422bc84fd90cfb7b7c6216a5f1b.png","https://d8j0ntlcm91z4.cloudfront.net/user_3Fp93g3AABsPKODQxzIxBVAjWHa/hf_20261220_204727_0dcfd91d-1d47-4fc8-950b-1eefdbe6de27.b6ef08c58a478f5e401a5cc0215377273209d0b0e626578766e1513c69648bc0.png","https://d8j0ntlcm91z4.cloudfront.net/user_3Fp93g3AABsPKODQxzIxBVAjWHa/hf_20261220_204727_f97298fd-98b7-4869-aac6-72adae95dc76.fe735af7ce53c9335d147c018e3a8e11661e2bde0b7198c091a0ed41eb2d9a6f.png","https://d8j0ntlcm91z4.cloudfront.net/user_3Fp93g3AABsPKODQxzIxBVAjWHa/hf_20261220_204726_9e292cea-8dd1-47de-a2e0-38e99df2bc42.0122d74cef4e84da78c92ee46c422be0715f1c91e2f05442bd9a760928a755c7.png"];
  function initQuotes() {
    document.querySelectorAll("[data-qrot]").forEach(function (box) {
      var qs = box.querySelectorAll(".q"), ds = box.querySelectorAll(".qdots i"), i = 0;
      if (qs.length < 2) return;
      setInterval(function () {
        qs[i].classList.remove("on"); if (ds[i]) ds[i].classList.remove("on");
        i = (i + 1) % qs.length;
        qs[i].classList.add("on"); if (ds[i]) ds[i].classList.add("on");
      }, 7000);
    });
  }
  function initBg() {
    var hero = document.querySelector(".hero3d"), img = hero && hero.querySelector(".h3-bg img"); if (!img) return;
    var orig = img.getAttribute("src"), q = (location.search.match(/[?&]bg=([0-5])/) || [])[1], cur = q || get("pt3-bg") || "1";
    var box = document.createElement("div"); box.className = "bg-pick"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Sfondo della Home");
    box.innerHTML = "<span>Sfondo</span>" + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-bg="' + n + '">' + n + "</button>"; }).join("") + '<button type="button" data-bg="0" title="Bosco, la versione precedente">Bosco</button>';
    document.body.appendChild(box);
    img.addEventListener("error", function () { if (img.getAttribute("src") !== orig) { img.src = orig; hero.classList.remove("bg-studio"); } });
    function set(n) { cur = String(n); put("pt3-bg", cur); if (cur === "0") { img.src = orig; hero.classList.remove("bg-studio"); } else { img.src = BGS[+cur - 1]; hero.classList.add("bg-studio"); }
      box.querySelectorAll("[data-bg]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.bg === cur); }); }
    box.querySelectorAll("[data-bg]").forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.bg); }); });
    set(cur);
  }

  window.PT = { buy: buy, prodByTitle: prodByTitle, user: user, toast: toast };
  document.addEventListener("DOMContentLoaded", function () { renderHomeSel(); renderSel(); initArea(); initAdmin(); initRev(); initBg(); initQuotes(); });
})();
