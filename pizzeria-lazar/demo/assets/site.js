/* Pizzeria Lazar - demo dicembre 2026 (Studio Digital Italia)
   Selettore versioni, pannello "Cosa abbiamo fatto", menu digitale, funzioni simulate, protezione demo. */
(function () {
  var KEY = "lazar-v";
  var V = { 1: ["Bosco", "Italiana + Inter"], 2: ["Brace", "Cormorant + Inter"], 3: ["Notte", "Italiana + Manrope"] };
  var PROTECT = true;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- toast per le funzioni simulate ---------- */
  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 4200);
  }

  /* ---------- selettore versioni ---------- */
  function setV(v) {
    document.documentElement.setAttribute("data-v", v); store(KEY, v);
    $$(".switcher [data-set]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.set === String(v) ? "true" : "false"); });
  }
  function buildSwitcher() {
    var sw = document.createElement("div"); sw.className = "switcher"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Versione di stile");
    var h = '<button class="tog" aria-label="Riduci o apri">–</button><b>Versione di stile</b><div class="opts">';
    for (var i = 1; i <= 3; i++) h += '<button data-set="' + i + '" aria-pressed="false">' + i + ". " + V[i][0] + "<small>" + V[i][1] + "</small></button>";
    sw.innerHTML = h + '</div><p class="note">Stessi contenuti, 3 stili. Si possono anche combinare.</p>';
    document.body.appendChild(sw);
    sw.addEventListener("click", function (e) {
      var b = e.target.closest("[data-set]"); if (b) setV(b.dataset.set);
      if (e.target.closest(".tog")) { sw.classList.toggle("min"); $(".tog", sw).textContent = sw.classList.contains("min") ? "+" : "–"; }
    });
    if (window.innerWidth < 900) { sw.classList.add("min"); $(".tog", sw).textContent = "+"; }
    setV(document.documentElement.getAttribute("data-v") || "1");
  }

  /* ---------- pannello "Cosa abbiamo fatto" ---------- */
  var HELP = '<header><h2>Cosa abbiamo fatto nel tuo sito</h2><p>Proposta 1 del preventivo n. 7.26, punto per punto</p><button class="hx" aria-label="Chiudi">×</button></header><div class="hb">'
  + '<p style="margin-top:16px">Questa è l\'anteprima del sito vetrina premium. <strong>Nome, menu, prezzi, indirizzo e foto sono di esempio</strong>: li sostituiamo con i vostri.</p>'
  + '<h3><span>1.</span> Tre stili da confrontare</h3><ul>'
  + '<li>Impostazione premium come il riferimento che ci avete indicato: foto a tutto schermo, frase manifesto, grandi riquadri colorati, valori con icone, pulsanti sempre in basso.</li><li>Stessi contenuti, 3 palette: <strong>Bosco</strong> (crema e verde), <strong>Brace</strong> (crema e mattone), <strong>Notte</strong> (crema, antracite e oro). Le cambi dal riquadro in basso a sinistra.</li>'
  + '<li>Colori e caratteri definitivi arrivano dal branding (logo e palette) che facciamo insieme.</li></ul>'
  + '<h3><span>2.</span> Sito vetrina premium</h3><ul>'
  + '<li><span class="ok">✓</span> <a href="#storia">storia</a>, <a href="#impasto">impasto</a>, <a href="#valori">valori</a>, <a href="#menu">menu</a>, <a href="#dove">orari e dove siamo</a>.</li>'
  + '<li><span class="ok">✓</span> Barra fissa in basso: menu, chiamata, WhatsApp, Instagram e indicazioni con un tocco.</li><li><span class="ok">✓</span> Spazio per le recensioni Google vere (mai inventate).</li>'
  + '<li><span class="ok">✓</span> Orario di oggi evidenziato in automatico.</li></ul>'
  + '<h3><span>3.</span> Menu digitale</h3><ul>'
  + '<li><span class="ok">✓</span> <a href="#menu">Menu</a> con categorie, ricerca per nome o ingrediente, prezzi.</li>'
  + '<li><span class="ok">✓</span> Allergeni su ogni piatto (Reg. UE 1169/2011) e filtro "senza..." per chi ha un\'allergia.</li>'
  + '<li><span class="ok">✓</span> Pizza finita segnalata (prova: l\'Ortolana).</li>'
  + '<li><span class="ok">✓</span> Le modifiche mensili (piatti, prezzi, orari, foto) sono incluse nel mantenimento.</li></ul>'
  + '<h3><span>4.</span> QR code</h3><ul>'
  + '<li><span class="ok">✓</span> Un <a href="#qr">QR</a> per tavoli, vetrina e cartoni: apre la vista solo menu. <a href="?tavolo=1#menu">Provala</a>.</li></ul>'
  + '<h3><span>5.</span> Google e statistiche</h3><ul>'
  + '<li><span class="ok">✓</span> Dati strutturati Restaurant con orari e menu, anteprima per i link condivisi.</li>'
  + '<li>Search Console, sitemap e collegamento alla scheda Google alla pubblicazione.</li>'
  + '<li>Google Analytics 4 e Microsoft Clarity si attivano solo dopo "Accetta" nel banner cookie.</li></ul>'
  + '<h3><span>6.</span> Sicurezza e privacy</h3><ul>'
  + '<li><span class="ok">✓</span> Font caricati dal sito, nessun dato a Google senza consenso.</li>'
  + '<li><span class="ok">✓</span> Mappa caricata solo dopo il consenso.</li>'
  + '<li>HTTPS, header di sicurezza, Privacy e Cookie Policy alla pubblicazione.</li></ul>'
  + '<div class="todo"><strong>Cosa ci serve da voi</strong><ul>'
  + '<li>La versione di stile che preferite</li><li>Il nome definitivo e il logo (dal branding)</li><li>Il menu vero con prezzi e allergeni</li>'
  + '<li>Indirizzo, telefono, WhatsApp, orari</li><li>Le foto: le facciamo noi nello shooting dell\'avvio social</li><li>Accesso al dominio e alla scheda Google</li></ul></div>'
  + '<p class="fine">Demo: prenotazioni, ordini WhatsApp e mappa sono simulati. Le foto sono provvisorie ed elaborate con intelligenza artificiale. Studio Digital Italia</p></div>';
  var panel;
  function openPanel(open) {
    if (!panel) {
      panel = document.createElement("aside"); panel.className = "panel"; panel.setAttribute("aria-label", "Cosa abbiamo fatto"); panel.innerHTML = HELP;
      document.body.appendChild(panel);
      panel.addEventListener("click", function (e) { if (e.target.closest(".hx")) openPanel(false); });
    }
    panel.classList.toggle("open", open !== false);
  }

  /* ---------- menu digitale ---------- */
  function eur(v) { return "€ " + (v % 1 ? v.toFixed(2).replace(".", ",") : v); }
  function buildMenu() {
    var list = $("#menuList"); if (!list || !window.MENU) return;
    var A = window.ALLERGENI, sel = $("#senza"), q = $("#q"), cats = $("#cats"), cur = "";
    Object.keys(A).forEach(function (k) { sel.insertAdjacentHTML("beforeend", '<option value="' + k + '">Senza ' + A[k].toLowerCase() + "</option>"); });
    $("#legend").innerHTML = Object.keys(A).map(function (k) { return "<span>" + k + ". " + A[k] + "</span>"; }).join("");
    cats.innerHTML = '<button aria-pressed="true" data-c="">Tutto</button>' + window.MENU.map(function (c) { return '<button aria-pressed="false" data-c="' + c.cat + '">' + c.cat + "</button>"; }).join("");
    function render() {
      var t = q.value.trim().toLowerCase(), s = +sel.value || 0, tot = 0;
      list.innerHTML = window.MENU.filter(function (c) { return !cur || c.cat === cur; }).map(function (c) {
        var its = c.items.filter(function (i) { return (!t || (i.n + " " + i.d).toLowerCase().indexOf(t) > -1) && (!s || i.a.indexOf(s) < 0); });
        tot += its.length; if (!its.length) return "";
        return '<div class="mcat"><h3 class="h h-m">' + c.cat + " <small>" + c.note + '</small></h3><div class="items">' + its.map(function (i) {
          var lb = (i.l || []).map(function (l) { return l === "veg" ? '<span class="lbl veg">Vegetariana</span>' : '<span class="lbl">Della casa</span>'; }).join("");
          var al = i.a.map(function (a) { return '<span class="al">' + a + " " + A[a] + "</span>"; }).join("");
          return '<div class="it' + (i.off ? " off" : "") + '"><h4>' + i.n + '</h4><span class="pr">' + eur(i.p) + "</span><p>" + i.d + '</p><div class="badges">' + lb + al + "</div></div>";
        }).join("") + "</div></div>";
      }).join("");
      $("#empty").hidden = tot > 0;
    }
    cats.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", cats).forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); cur = b.dataset.c; render();
    });
    q.addEventListener("input", render); sel.addEventListener("change", render); render();
  }

  /* ---------- cookie (simulato: in produzione consent.js carica GA4 e Clarity solo dopo Accetta) ---------- */
  function cookie() {
    if (store("lazar-cookie") || document.documentElement.classList.contains("tavolo")) return;
    var c = document.createElement("div"); c.className = "cookie"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "Cookie");
    c.innerHTML = '<button class="x" aria-label="Chiudi e rifiuta">×</button><b>Cookie</b>Usiamo cookie tecnici, sempre attivi, e cookie statistici (Google Analytics 4 e Microsoft Clarity) solo se accetti. Puoi cambiare idea da "Preferenze cookie" in fondo alla pagina.<div class="row"><button data-c="no">Rifiuta</button><button data-c="pers">Personalizza</button><button data-c="si">Accetta</button></div>';
    document.body.appendChild(c);
    c.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.c === "pers") { toast("Demo: qui si aprono le singole scelte (statistiche sì o no)."); return; }
      store("lazar-cookie", b.dataset.c || "no"); c.remove();
    });
  }

  /* ---------- protezione demo privata ---------- */
  function protect() {
    if (!PROTECT) return;
    var wm = document.createElement("div"); wm.className = "wm"; document.body.appendChild(wm);
    document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    document.addEventListener("keydown", function (e) {
      var k = (e.key || "").toLowerCase();
      if (e.key === "F12" || ((e.ctrlKey || e.metaKey) && (k === "u" || k === "s")) || ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c"))) { e.preventDefault(); toast("Anteprima riservata di Studio Digital Italia."); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var tav = /[?&]tavolo=1/.test(location.search);
    if (tav) document.documentElement.classList.add("tavolo");
    buildMenu();
    if (!tav) { buildSwitcher(); }
    var hb = document.createElement("button"); hb.className = "help-btn no-tav"; hb.setAttribute("aria-label", "Cosa abbiamo fatto"); hb.textContent = "?";
    hb.addEventListener("click", function () { openPanel(true); }); document.body.appendChild(hb);
    $$("[data-help]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openPanel(true); }); });
    if (/[?&]info=1/.test(location.search)) openPanel(true);

    /* funzioni simulate */
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-demo]"); if (!a) return;
      e.preventDefault(); toast(a.dataset.demo);
      if (panel && a.closest(".panel")) openPanel(false);
    });
    $$(".panel a[href^='#']").forEach(function (a) { a.addEventListener("click", function () { openPanel(false); }); });
    document.addEventListener("click", function (e) { var a = e.target.closest(".panel a[href^='#'], .panel a[href^='?']"); if (a) openPanel(false); });

    /* menu telefono */
    var top = null, bg = null;
    if (bg) bg.addEventListener("click", function () { var o = top.classList.toggle("open"); bg.setAttribute("aria-expanded", o); });
    $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { top.classList.remove("open"); }); });

    /* Esc chiude pannelli */
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (panel) openPanel(false); if (top) top.classList.remove("open"); } });

    /* orario di oggi */
    var d = new Date().getDay();
    $$(".hours li").forEach(function (li) { if (+li.dataset.d === d) li.classList.add("today"); });

    /* comparsa leggera */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      $$(".rv").forEach(function (el) { io.observe(el); });
    } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

    /* carosello foto */
    var reel = $(".reel");
    $$("[data-reel]").forEach(function (b) { b.addEventListener("click", function () { reel.scrollBy({ left: (+b.dataset.reel) * reel.clientWidth * .7, behavior: "smooth" }); }); });
    cookie(); protect();
  });
})();
