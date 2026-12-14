/* Paola Torrieri - demo dicembre 2 (Studio Digital Italia)
   Funzioni dimostrative: in produzione Calendly, Stripe e newsletter sono reali. */
(function () {
  var V_NAMES = { 3: ["Lino", "1"], 4: ["Salvia", "2"] }, V_DESC = { 3: "Newsreader e Mulish, toni cipria", 4: "Spectral e Nunito, toni salvia" };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function setV(v) {
    document.documentElement.setAttribute("data-v", v);
    store("pt2-v", v);
    document.querySelectorAll(".switcher [data-set], .demo-v [data-set]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.set === String(v) ? "true" : "false"); });
    // i link interni portano con se la versione scelta
    document.querySelectorAll("a[href$='.html'], a[href*='.html#']").forEach(function (a) {
      var h = a.getAttribute("href"); if (/^https?:/.test(h)) return;
      var parts = h.split("#"); a.setAttribute("href", parts[0].split("?")[0] + "?v=" + v + (parts[1] ? "#" + parts[1] : ""));
    });
  }


  var OK = '<span class="ok">✓</span> ';
  var HELP = '<header><h2>Cosa abbiamo fatto nel tuo sito</h2><p>Nuova demo: area clienti, gestionale e selezione del mese</p><button class="hx" aria-label="Chiudi">×</button></header><div class="hb">'
  + '<p style="margin-top:16px">Paola, in questa versione il sito ha due parti nuove: <strong>l\'area clienti</strong> per chi acquista i tuoi corsi e <strong>il tuo gestionale</strong>, da cui controlli tutto. Tieni aperto il pannello mentre navighi: i link portano alle pagine giuste.</p>'
  + '<h3><span>1.</span> Due versioni, più calde e meno "negozio"</h3><ul>'
  + '<li><strong>1. Lino</strong>: toni cipria e caratteri da libro, morbidi e leggibili.</li><li><strong>2. Salvia</strong>: toni verde salvia, foto ad arco, caratteri tondi e gentili.</li>'
  + '<li>' + OK + 'Caratteri nuovi, sfondo color carta, pulsanti più delicati, meno effetti: un sito che parla alle persone che ti seguono, non una vetrina.</li>'
  + '<li>Le cambi dal riquadro <strong>"Versione di stile"</strong> in basso a sinistra (sul telefono: 1 e 2 nella barra scura in alto).</li></ul>'
  + '<h3><span>2.</span> Area clienti</h3><ul>'
  + '<li>' + OK + 'Chi compra un corso paga con Stripe e riceve un\'email. Poi crea il suo accesso nell\'<a href="area-clienti.html">area clienti</a> <strong>con la stessa email del pagamento</strong>: così il sito la riconosce.</li>'
  + '<li>' + OK + 'Dentro trova <strong>solo quello che ha acquistato</strong>: corsi, meditazioni, guide e il tuo libro in regalo.</li>'
  + '<li>' + OK + 'Quando si registra sceglie lei se ricevere la newsletter, con una casella non spuntata. Può cambiare idea dal suo profilo.</li>'
  + '<li>Prova: entra come Giulia (<em>giulia.rossi@esempio.it</em>, password <em>demo1234</em>) oppure compra un corso con la tua email e segui i passaggi.</li></ul>'
  + '<h3><span>3.</span> Videocorsi solo da guardare</h3><ul>'
  + '<li>' + OK + 'I video si guardano dentro l\'area, in streaming: niente pulsante di download, link che scadono, visibili solo da chi ha pagato.</li>'
  + '<li>' + OK + 'Sul video scorre in trasparenza l\'email di chi lo guarda: scoraggia chi volesse registrarlo e passarlo ad altri.</li>'
  + '<li>Ogni cliente vede le lezioni viste e da vedere, e riprende da dove si era fermata.</li></ul>'
  + '<h3><span>4.</span> Il tuo gestionale</h3><ul>'
  + '<li>' + OK + 'Dal <a href="gestionale.html">gestionale</a> carichi i corsi e i video, vedi chi ha pagato e chi si è registrata, dai l\'accesso a mano a chi paga con bonifico e colleghi un\'email diversa se una cliente ha sbagliato.</li>'
  + '<li>' + OK + 'Tutto quello che fai lì compare subito sul sito e nell\'area clienti (nella demo, dentro questo browser).</li></ul>'
  + '<h3><span>5.</span> Newsletter</h3><ul>'
  + '<li>' + OK + 'La scrivi e la mandi dal gestionale: a tutte le iscritte, oppure solo alle iscritte a un corso che hanno dato il consenso.</li>'
  + '<li>' + OK + 'Con un clic la riempi con la selezione del mese. Puoi programmarla per il 1° del mese e mandarti una prova.</li></ul>'
  + '<h3><span>6.</span> Selezione del mese a calendario</h3><ul>'
  + '<li>' + OK + 'La <a href="selezione-del-mese.html">selezione del mese</a> ora ha un tema e un tuo pensiero, poi olio, corso, meditazione, lettura e rituale. In Home compare quella del mese in corso.</li>'
  + '<li>' + OK + 'Nel gestionale c\'è il calendario dei 12 mesi: quando ci mandi il tuo calendario lo inseriamo, e ogni mese va online da solo il giorno 1.</li></ul>'
  + '<div class="todo"><strong>Cosa ci serve da te</strong><ul>'
  + '<li>Il calendario della selezione del mese per il 2027</li><li>La versione che preferisci, Lino o Salvia</li><li>L\'elenco dei corsi con lezioni e video, e i prezzi veri</li><li>Se guide e libro devono essere solo da leggere online o anche scaricabili</li><li>Il servizio newsletter che usi già, se ne usi uno</li></ul></div>'
  + '<p class="fine">Questa è una demo: pagamenti, email e video sono simulati, nomi e dati sono di esempio. Studio Digital Italia</p></div>';

  document.addEventListener("DOMContentLoaded", function () {
    /* Selettore versioni */
    var sw = document.createElement("div");
    sw.className = "switcher"; sw.setAttribute("aria-label", "Scegli la versione di stile");
    var html = '<button class="tog" aria-label="Riduci" title="Riduci">–</button><b>Versione di stile</b><div class="opts">';
    [3, 4].forEach(function (i) { html += '<button data-set="' + i + '" aria-pressed="false">' + V_NAMES[i][1] + ". " + V_NAMES[i][0] + "<small>" + V_DESC[i] + "</small></button>"; });
    sw.innerHTML = html + '</div><p class="note">Due versioni nuove, stessi contenuti.</p>';
    document.body.appendChild(sw);
    if (window.innerWidth < 700) { sw.classList.add("min"); sw.querySelector(".tog").textContent = "+"; }
    /* su telefono: scelta versione nella barra in alto */
    var bar = document.querySelector(".demo-bar");
    if (bar) { var dv = document.createElement("span"); dv.className = "demo-v"; dv.innerHTML = "Stile:" + [3, 4].map(function (i) { return '<button data-set="' + i + '" aria-pressed="false" aria-label="Versione ' + V_NAMES[i][1] + ' ' + V_NAMES[i][0] + '">' + V_NAMES[i][1] + "</button>"; }).join("");
      bar.appendChild(dv); dv.querySelectorAll("[data-set]").forEach(function (b) { b.addEventListener("click", function () { setV(b.dataset.set); }); }); }
    sw.querySelectorAll("[data-set]").forEach(function (b) { b.addEventListener("click", function () { setV(b.dataset.set); }); });
    sw.querySelector(".tog").addEventListener("click", function () { sw.classList.toggle("min"); this.textContent = sw.classList.contains("min") ? "+" : "–"; });
    setV(document.documentElement.getAttribute("data-v") || "3");

    /* Pulsante ? e pannello laterale */
    var hb = document.createElement("button"); hb.className = "help-btn"; hb.setAttribute("aria-label", "Cosa abbiamo fatto nel sito"); hb.setAttribute("aria-controls", "help"); hb.setAttribute("aria-expanded", "false");
    hb.innerHTML = '?<span class="lbl">Cosa abbiamo fatto</span>';
    var ov = document.createElement("div"); ov.className = "help-ov";
    var hp = document.createElement("aside"); hp.className = "help"; hp.id = "help"; hp.setAttribute("aria-label", "Cosa abbiamo fatto nel sito"); hp.innerHTML = HELP;
    document.body.appendChild(hb); document.body.appendChild(ov); document.body.appendChild(hp);
    function helpOpen(o) { hp.classList.toggle("show", o); ov.classList.toggle("show", o); document.body.classList.toggle("noscroll", o); hb.setAttribute("aria-expanded", o); if (o) hp.querySelector(".hx").focus(); }
    hb.addEventListener("click", function () { helpOpen(true); });
    document.querySelectorAll(".help-h").forEach(function (x) { x.addEventListener("click", function () { helpOpen(true); }); });
    ov.addEventListener("click", function () { helpOpen(false); });
    hp.querySelector(".hx").addEventListener("click", function () { helpOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && hp.classList.contains("show")) helpOpen(false); });
    if (/[?&]info=1/.test(location.search)) helpOpen(true);
    setV(document.documentElement.getAttribute("data-v") || "3");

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
