/* Paola Torrieri - demo dicembre 3 (Studio Digital Italia), solo versione Salvia
   Funzioni dimostrative: in produzione Calendly, Stripe e newsletter sono reali. */
(function () {
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function setV() { document.documentElement.setAttribute("data-v", "4"); }

  var OK = '<span class="ok">✓</span> ';
  var HELP = '<header><h2>Cosa abbiamo fatto nel tuo sito</h2><p>Nuova demo: l\'area clienti al centro</p><button class="hx" aria-label="Chiudi">×</button></header><div class="hb">'
  + '<p style="margin-top:16px">Paola, in questa versione il sito somiglia meno a un negozio e di più a un luogo dove continuare il percorso con te: <strong>l\'area clienti</strong> diventa il cuore del sito. Tieni aperto il pannello mentre navighi.</p>'
  + '<h3><span>1.</span> Meno vetrina</h3><ul>'
  + '<li>' + OK + 'Una sola versione grafica, Salvia: toni verdi, foto ad arco, caratteri gentili.</li>'
  + '<li>' + OK + 'Niente "Acquista" e prezzi in grande: i corsi si presentano con il programma e un contributo indicato con discrezione.</li>'
  + '<li>' + OK + 'In Home, al posto della vetrina dei prodotti, c\'è <strong>la tua area clienti</strong>: cosa trova chi inizia un percorso con te.</li></ul>'
  + '<h3><span>2.</span> L\'area clienti si vede ovunque</h3><ul>'
  + '<li>' + OK + 'Pulsante <strong>Area clienti</strong> sempre in alto, voce nel menu e nel piede del sito.</li>'
  + '<li>' + OK + 'Un <strong>pop up</strong> in basso a sinistra, come sul sito di Studio Digital Italia: compare dopo 25 secondi o a metà pagina, una volta ogni 3 giorni. A chi è già entrata dice "Bentornata" e la riporta alla lezione dove si era fermata. <a href="index.html?pop=1">Guardalo adesso</a>.</li>'
  + '<li>' + OK + 'Ogni corso spiega cosa si trova nell\'area: video, diario, materiali e domande a te.</li></ul>'
  + '<h3><span>3.</span> Cosa trova la cliente nell\'area</h3><ul>'
  + '<li>' + OK + '<strong>Panoramica</strong>: riprende dalla lezione dove si era fermata, vede i prossimi incontri, i tuoi messaggi in bacheca e il pensiero del mese.</li>'
  + '<li>' + OK + '<strong>Lezioni</strong> solo da guardare, con sotto un esercizio, le sue note, i materiali e il pulsante per farti una domanda.</li>'
  + '<li>' + OK + '<strong>Il mio diario</strong>: gli esercizi delle lezioni e i pensieri liberi, con l\'umore del giorno. Lo legge solo lei.</li>'
  + '<li>' + OK + '<strong>Domande a Paola</strong>: le scrive dall\'area, tu rispondi dal gestionale e lei vede la risposta.</li>'
  + '<li>' + OK + '<strong>Incontri</strong> con le date, il link Zoom e il pulsante per metterli nel calendario del telefono. Da qui può anche prenotare un colloquio con te.</li>'
  + '<li>' + OK + '<strong>Materiali</strong> e <strong>attestato</strong>, che si sblocca quando finisce il corso.</li>'
  + '<li>' + OK + '<strong>Un regalo ogni mese</strong>: una meditazione riservata a chi ha l\'area.</li>'
  + '<li>' + OK + '<strong>Altri percorsi</strong>: si iscrive a un nuovo corso da dentro l\'area, con la sua email, e lo trova subito senza registrarsi di nuovo.</li>'
  + '<li>Prova: entra come Giulia (<em>giulia.rossi@esempio.it</em>, password <em>demo1234</em>).</li></ul>'
  + '<h3><span>4.</span> Il tuo gestionale</h3><ul>'
  + '<li>' + OK + 'Nel <a href="gestionale.html">gestionale</a> ci sono due sezioni nuove: <strong>Domande</strong>, per rispondere alle clienti, e <strong>Bacheca e incontri</strong>, per scrivere un messaggio a tutte o agli iscritti di un corso e fissare le date.</li>'
  + '<li>Restano corsi e video, clienti, newsletter, selezione del mese e pagamenti.</li></ul>'
  + '<h3><span>6.</span> Sfondo della Home</h3><ul>'
  + '<li>' + OK + 'Cinque sfondi nuovi ricreati dal tuo studio, più professionali del bosco: li cambi con i pulsanti <strong>Sfondo 1-5</strong> in basso a destra della Home. "Bosco" rimette quello di prima.</li></ul>'
  + '<h3><span>5.</span> Le vostre parole</h3><ul>'
  + '<li>' + OK + 'I 28 messaggi arrivati su WhatsApp dopo il sondaggio su Instagram, riportati <strong>così come sono</strong>, nella pagina <a href="recensioni.html">Le vostre parole</a>, divisi per percorsi individuali, oli, Bioanalogia, corsi e incontri.</li>'
  + '<li>' + OK + 'Una scelta di tre in Home, nelle pagine Counseling, Benessere olistico e Corsi.</li>'
  + '<li>Senza nomi: solo M.F., che ha firmato. Prima di pubblicare serve l\'ok di chi li ha scritti.</li></ul>'
  + '<div class="todo"><strong>Cosa ci serve da te</strong><ul>'
  + '<li>Il calendario della selezione del mese per il 2027</li><li>L\'elenco dei corsi con lezioni, video e un esercizio per ogni lezione</li><li>Se vuoi il regalo del mese e gli incontri di gruppo per le clienti</li><li>I materiali da mettere nell\'area (schede, slide)</li><li>Il servizio newsletter che usi già, se ne usi uno</li></ul></div>'
  + '<p class="fine">Questa è una demo: pagamenti, email e video sono simulati, nomi e dati sono di esempio. Studio Digital Italia</p></div>';

  document.addEventListener("DOMContentLoaded", function () {
    setV();

    /* Pulsante ? e pannello laterale */
    var hb = document.createElement("button"); hb.className = "help-btn"; hb.setAttribute("aria-label", "Cosa abbiamo fatto nel sito"); hb.setAttribute("aria-controls", "help"); hb.setAttribute("aria-expanded", "false");
    hb.innerHTML = '?<span class="lbl">Cosa abbiamo fatto</span>';
    var ov = document.createElement("div"); ov.className = "help-ov";
    var hp = document.createElement("aside"); hp.className = "help"; hp.id = "help"; hp.setAttribute("aria-label", "Cosa abbiamo fatto nel sito"); hp.innerHTML = HELP;
    document.body.appendChild(hb); document.body.appendChild(ov); document.body.appendChild(hp);
    function helpOpen(o) { hp.classList.toggle("show", o); ov.classList.toggle("show", o); document.body.classList.toggle("noscroll", o); hb.setAttribute("aria-expanded", o); if (o) hp.querySelector(".hx").focus(); }
    hb.addEventListener("click", function () { helpOpen(true); });
    document.querySelectorAll(".help-h, .help-open").forEach(function (x) { x.addEventListener("click", function (e) { e.preventDefault(); helpOpen(true); }); });
    ov.addEventListener("click", function () { helpOpen(false); });
    hp.querySelector(".hx").addEventListener("click", function () { helpOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && hp.classList.contains("show")) helpOpen(false); });
    if (/[?&]info=1/.test(location.search)) helpOpen(true);
    setV();

    /* Effetti 3D (attivi solo nelle versioni 3 e 4) */
    var fine = window.matchMedia("(pointer: fine)").matches, still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function is3d() { var v = document.documentElement.getAttribute("data-v"); return v === "3" || v === "4"; }
    var hero = document.querySelector(".hero3d");
    if (hero && !still) {
      var stage = hero.querySelector(".h3-stage");
      var move = function (x, y) { hero.style.setProperty("--mx", x.toFixed(3)); hero.style.setProperty("--my", y.toFixed(3)); if (stage) { stage.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); stage.style.setProperty("--rx", (y * -8).toFixed(2) + "deg"); } };
      if (fine) hero.addEventListener("pointermove", function (e) { if (!is3d()) return; var r = hero.getBoundingClientRect(); move((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); });
      hero.addEventListener("pointerleave", function () { move(0, 0); });
      if (!fine) { var t0 = 0; (function loop(t) { if (is3d() && hero.getBoundingClientRect().bottom > 0) { var k = t / 2400; move(Math.sin(k) * .6, Math.cos(k * .8) * .4); } requestAnimationFrame(loop); })(t0); }
    }
    if (fine && !still) document.querySelectorAll(".tilt").forEach(function (c) {
      c.addEventListener("pointermove", function (e) { if (!is3d()) return; var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.setProperty("--ry", (x * 12).toFixed(2) + "deg"); c.style.setProperty("--rx", (y * -10).toFixed(2) + "deg"); });
      c.addEventListener("pointerleave", function () { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); });
    });

    /* Menu mobile */
    var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
    if (burger) burger.addEventListener("click", function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

    /* Accordion FAQ */
    document.querySelectorAll(".acc button").forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", function () {
        var it = b.parentNode, a = it.querySelector(".ans"), o = it.classList.toggle("open");
        b.setAttribute("aria-expanded", o); a.style.maxHeight = o ? a.scrollHeight + "px" : null;
      });
    });

    /* Comparsa leggera */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });

    /* Modali */
    function open(id) { var m = document.getElementById(id); if (m) { m.classList.add("show"); var f = m.querySelector("button, input"); if (f) f.focus(); } }
    function close(m) { m.classList.remove("show"); }
    document.querySelectorAll(".modal").forEach(function (m) {
      m.addEventListener("click", function (e) { if (e.target === m || e.target.classList.contains("x") || e.target.hasAttribute("data-close")) close(m); });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") document.querySelectorAll(".modal.show").forEach(close); });
    function toast(t) { var el = document.querySelector(".toast"); el.textContent = t; el.classList.add("show"); setTimeout(function () { el.classList.remove("show"); }, 4200); }

    /* Calendly (simulato) */
    document.querySelectorAll("[data-book]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); if (hp.classList.contains("show")) helpOpen(false); open("m-book"); }); });
    var cal = document.querySelector("#m-book .cal"), slots = document.querySelector("#m-book .slots");
    if (cal) {
      var d = new Date(), days = ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"], n = 0;
      while (n < 10) { d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue;
        var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.textContent = days[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); cal.appendChild(b); n++; }
      cal.addEventListener("click", function (e) {
        if (e.target.tagName !== "BUTTON") return;
        cal.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); e.target.setAttribute("aria-pressed", "true");
        slots.innerHTML = ""; ["10:00", "11:30", "15:00", "17:30"].forEach(function (t) { var s = document.createElement("button"); s.type = "button"; s.textContent = t; s.setAttribute("aria-pressed", "false"); slots.appendChild(s); });
      });
      slots.addEventListener("click", function (e) {
        if (e.target.tagName !== "BUTTON") return;
        close(document.getElementById("m-book"));
        toast("Incontro conoscitivo prenotato (demo). In produzione: conferma Calendly e link Zoom via email.");
      });
    }

    /* Acquisto corso (simulato Stripe) */
    document.querySelectorAll("[data-buy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = document.getElementById("m-buy");
        m.querySelector(".what").textContent = b.dataset.buy;
        var rec = m.querySelector(".rec"); rec.style.display = b.dataset.type === "reg" ? "flex" : "none";
        open("m-buy");
      });
    });
    var go = document.querySelector("#m-buy .go");
    if (go) go.addEventListener("click", function () {
      var m = document.getElementById("m-buy"), rec = m.querySelector(".rec");
      if (rec.style.display !== "none" && !rec.querySelector("input").checked) { toast("Per i corsi registrati serve accettare l'accesso immediato."); return; }
      var em = document.getElementById("buy-e");
      if (!em.value || !em.checkValidity()) { toast("Scrivi la tua email: la userai per entrare nell'area clienti."); em.focus(); return; }
      var p = window.PT && PT.buy(m.querySelector(".what").textContent, em.value);
      close(m);
      if (p) { toast("Pagamento Stripe simulato: ricevuto!"); setTimeout(function () { location.href = "area-clienti.html?nuovo=1&email=" + encodeURIComponent(em.value.trim().toLowerCase()); }, 900); }
      else toast("Pagamento simulato. Riceverai un'email con i dettagli dell'incontro e il link alla tua area clienti.");
    });

    /* Filtri corsi */
    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        document.querySelectorAll(".course").forEach(function (c) { c.classList.toggle("hide", b.dataset.f !== "all" && c.dataset.type !== b.dataset.f); });
      });
    });

    /* Form dimostrativi */
    document.querySelectorAll("form[data-demo]").forEach(function (f) {
      f.addEventListener("submit", function (e) { e.preventDefault(); toast(f.dataset.demo || "Grazie! (invio dimostrativo)"); f.reset(); });
    });

    /* Cookie banner */
    var ck = document.querySelector(".cookie");
    if (ck && !store("pt-ck")) ck.classList.add("show");
    document.querySelectorAll("[data-ck]").forEach(function (b) { b.addEventListener("click", function () { store("pt-ck", b.dataset.ck); ck.classList.remove("show"); }); });

    /* Barra azioni su telefono */
    var mbar = document.querySelector(".mbar");
    if (mbar) { var showBar = function () { mbar.classList.toggle("show", window.scrollY > 420); }; window.addEventListener("scroll", showBar, { passive: true }); showBar(); }

    /* Torna su */
    var tt = document.querySelector(".totop");
    window.addEventListener("scroll", function () { tt.classList.toggle("show", window.scrollY > 900 && !(ck && ck.classList.contains("show"))); }, { passive: true });
    tt.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  });
})();
