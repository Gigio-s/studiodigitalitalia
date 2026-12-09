/* Paola Torrieri - demo dicembre 2026 (Studio Digital Italia)
   Funzioni dimostrative: in produzione Calendly, Stripe e newsletter sono reali. */
(function () {
  var V_NAMES = { 1: ["Cipria", "come a novembre"], 2: ["Naturale", "come a novembre"], 3: ["Atelier 3D", "nuova"], 4: ["Bosco 3D", "nuova"] };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function setV(v) {
    document.documentElement.setAttribute("data-v", v);
    store("pt-v", v);
    document.querySelectorAll(".switcher [data-set], .demo-v [data-set]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.set === String(v) ? "true" : "false"); });
    // i link interni portano con se la versione scelta
    document.querySelectorAll("a[href$='.html'], a[href*='.html#']").forEach(function (a) {
      var h = a.getAttribute("href"); if (/^https?:/.test(h)) return;
      var parts = h.split("#"); a.setAttribute("href", parts[0].split("?")[0] + "?v=" + v + (parts[1] ? "#" + parts[1] : ""));
    });
  }


  var OK = '<span class="ok">✓</span> ';
  var HELP = '<header><h2>Cosa abbiamo fatto nel tuo sito</h2><p>Demo di dicembre: le tue richieste e le novità</p><button class="hx" aria-label="Chiudi">×</button></header><div class="hb">'
  + '<p style="margin-top:16px">Paola, questa è la nuova versione del sito. Puoi tenere aperto il pannello mentre navighi: i link portano alle pagine giuste.</p>'
  + '<h3><span>1.</span> Quattro versioni da confrontare</h3><ul>'
  + '<li><strong>1. Cipria</strong> e <strong>2. Naturale</strong>: gli stili che ti sono piaciuti nella demo precedente.</li>'
  + '<li><strong>3. Atelier 3D</strong> e <strong>4. Bosco 3D</strong>: le due versioni nuove, con più profondità. Muovi il mouse sulla prima schermata e passa sopra le schede: le foto e i riquadri si muovono su più livelli.</li>'
  + '<li>Le cambi dal riquadro <strong>"Versione di stile"</strong> in basso a sinistra (sul telefono: i numeri 1-4 nella barra scura in alto). Contenuti uguali in tutte e 4.</li></ul>'
  + '<h3><span>2.</span> Le tue foto vere</h3><ul>'
  + '<li>' + OK + 'Abbiamo usato le foto professionali che ci hai mandato: i colori dei tuoi vestiti (rosa, azzurro, fucsia) e la parete verde riprendono già i toni del sito.</li>'
  + '<li>' + OK + 'Il tuo logo vero è nell\'intestazione di ogni pagina.</li>'
  + '<li>' + OK + 'Le foto sono alleggerite per il web, così il sito si apre veloce anche dal telefono.</li></ul>'
  + '<h3><span>3.</span> Da Instagram alla vendita</h3><ul>'
  + '<li>' + OK + 'Pagina <a href="inizia-qui.html">Inizia da qui</a>: è il link da mettere nella bio di Instagram. Chi arriva trova subito corso del mese, consigliati, shop, incontro gratuito e collaborazioni.</li>'
  + '<li>' + OK + 'In Home, subito sotto la prima schermata, la striscia "Arrivi da Instagram?" porta in un clic a corso, prodotti e incontro gratuito.</li>'
  + '<li>' + OK + 'Nuovo <a href="shop.html">Shop</a> con tutto quello che vendi in un posto solo: corsi, prodotti digitali (meditazioni, mini-guide, libro in PDF) e prodotti fisici (oli e kit).</li>'
  + '<li>' + OK + 'In ogni pagina dei percorsi c\'è un riquadro "Inizia da casa" che propone il prodotto collegato a quel tema.</li></ul>'
  + '<h3><span>4.</span> Consigliati del mese</h3><ul>'
  + '<li>' + OK + 'Nuova sezione <a href="consigliati.html">Consigliati del mese</a>, anche in Home: olio, corso, meditazione, lettura e un rituale gratuito. Ogni mese la aggiorniamo con te.</li>'
  + '<li>' + OK + 'Ogni consiglio ha il suo pulsante: acquista, iscriviti o scopri l\'olio sul tuo negozio doTERRA.</li></ul>'
  + '<h3><span>5.</span> Collaborazioni</h3><ul>'
  + '<li>' + OK + 'Pagina <a href="collaborazioni.html">Collaborazioni</a> per scuole, associazioni, aziende, centri olistici e brand affini: formati, come funziona e modulo per proporre una collaborazione.</li></ul>'
  + '<h3><span>6.</span> Pagine più ordinate</h3><ul>'
  + '<li>' + OK + 'I percorsi ora sono raccolti in 3 pagine, come nel tuo documento dei servizi: <a href="counseling.html">Counseling</a>, <a href="benessere-olistico.html">Benessere olistico</a> (psicoaromaterapia, meditazione, Bioanalogia), <a href="famiglia-relazioni.html">Famiglia e relazioni</a> (genitori, adolescenti, coppie, tutor dell\'apprendimento).</li>'
  + '<li>' + OK + 'Testi ripresi dal tuo documento dei servizi e dalle tue FAQ, senza riferimenti al Centro Ines e senza affermazioni sanitarie.</li></ul>'
  + '<h3><span>7.</span> Resta tutto quello di prima</h3><ul>'
  + '<li>Prenotazione Calendly dell\'incontro gratuito, corsi con pagamento Stripe e casella per il recesso, newsletter con regalo, blog con l\'olio del mese, formazione e titoli, frase sul counseling in fondo a ogni pagina, banner dei cookie.</li></ul>'
  + '<div class="todo"><strong>Cosa ci serve da te</strong><ul>'
  + '<li>La versione che preferisci</li><li>Prodotti e prezzi veri: corsi, meditazioni, guide, kit</li><li>I consigliati di questo mese</li>'
  + '<li>Il titolo del tuo libro e se esiste anche in versione cartacea</li><li>Il formato delle collaborazioni che vuoi proporre</li><li>Lo stato della scuola Corpo Anima e Spirito</li></ul></div>'
  + '<p class="fine">Questa è una demo: prenotazioni, pagamenti e iscrizioni sono simulati, prodotti, prezzi e articoli sono di esempio. Studio Digital Italia</p></div>';

  document.addEventListener("DOMContentLoaded", function () {
    /* Selettore versioni */
    var sw = document.createElement("div");
    sw.className = "switcher"; sw.setAttribute("aria-label", "Scegli la versione di stile");
    var html = '<button class="tog" aria-label="Riduci" title="Riduci">–</button><b>Versione di stile</b><div class="opts">';
    for (var i = 1; i <= 4; i++) html += '<button data-set="' + i + '" aria-pressed="false">' + i + ". " + V_NAMES[i][0] + "<small>" + V_NAMES[i][1] + "</small></button>";
    sw.innerHTML = html + '</div><p class="note">1 e 2 dalla demo di novembre, 3 e 4 nuove con effetto 3D.</p>';
    document.body.appendChild(sw);
    if (window.innerWidth < 700) { sw.classList.add("min"); sw.querySelector(".tog").textContent = "+"; }
    /* su telefono: scelta versione nella barra in alto */
    var bar = document.querySelector(".demo-bar");
    if (bar) { var dv = document.createElement("span"); dv.className = "demo-v"; dv.innerHTML = "Stile:" + [1,2,3,4].map(function (i) { return '<button data-set="' + i + '" aria-pressed="false" aria-label="Versione ' + i + ' ' + V_NAMES[i][0] + '">' + i + "</button>"; }).join("");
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
      close(m); toast("Demo: qui si apre il pagamento Stripe. Dopo il pagamento arriva l'email con l'accesso al corso e il libro in PDF.");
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
