/* UDL-Praxisfinder – Ablauf der Seite (keine Server, keine Datenbank) */
(function () {
  "use strict";

  const SPEICHER_KEY = "udl-kompass-vorhaben";
  const AMPEL = [
    { id: "gelb", label: "Probiere ich als Nächstes" },
    { id: "gruen", label: "Mache ich schon" },
    { id: "grau", label: "Später" },
  ];

  const inhalt = document.getElementById("inhalt");
  const zaehler = document.getElementById("zaehler");
  const meldungEl = document.getElementById("meldung");

  const nachNr = Object.fromEntries(LEITLINIEN.map((l) => [l.nr, l]));
  const bereichVon = (nr) => Number(nr.split(".")[0]);
  const prinzipVon = (nr) => PRINZIPIEN.find((p) => p.bereiche.includes(bereichVon(nr)));

  /* ---------- Merkliste (bleibt im Browser gespeichert) ---------- */
  function ladeVorhaben() {
    try { return JSON.parse(localStorage.getItem(SPEICHER_KEY)) || {}; }
    catch (e) { return {}; }
  }
  let vorhaben = ladeVorhaben();
  function speichere() {
    try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(vorhaben)); } catch (e) { /* z. B. privater Modus */ }
    aktualisiereZaehler();
  }
  function aktualisiereZaehler() {
    zaehler.textContent = Object.keys(vorhaben).length;
  }

  /* ---------- Hilfen ---------- */
  function esc(text) {
    return String(text).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]));
  }
  let meldungTimer;
  function meldung(text) {
    meldungEl.textContent = text;
    meldungEl.classList.add("sichtbar");
    clearTimeout(meldungTimer);
    meldungTimer = setTimeout(() => meldungEl.classList.remove("sichtbar"), 2200);
  }
  // Eigenes Bild, falls eingetragen – sonst das Icon
  // «1 UDL-Leitlinie», «35 UDL-Leitlinien»
  function anzahlText(n) {
    return `${n} UDL-Leitlinie${n === 1 ? "" : "n"}`;
  }

  // Drehrad für die Überraschung: Grün, Violett, Blau – kräftig und hell im Wechsel
  function drehrad(klasse) {
    const farben = ["#0e7a3e", "#acdabd", "#5f2a82", "#cabfd9", "#006eb4", "#a8def3"];
    const punkt = (winkel) => {
      const w = (winkel - 90) * Math.PI / 180;
      return `${(50 + 44 * Math.cos(w)).toFixed(2)} ${(54 + 44 * Math.sin(w)).toFixed(2)}`;
    };
    const stuecke = farben.concat(farben).map((f, i) =>
      `<path d="M50 54 L${punkt(i * 30)} A44 44 0 0 1 ${punkt((i + 1) * 30)} Z" fill="${f}"/>`).join("");
    return `<svg class="drehrad ${klasse || ""}" viewBox="0 0 100 100" aria-hidden="true">
      <g class="rad">${stuecke}<circle cx="50" cy="54" r="44" fill="none" stroke="#1d2a24" stroke-width="2.5"/></g>
      <circle cx="50" cy="54" r="7" fill="#fff" stroke="#1d2a24" stroke-width="2.5"/>
      <path d="M45 0 H55 L50 20 Z" fill="#1d2a24"/>
    </svg>`;
  }

  function symbol(eintrag, klasse) {
    if (eintrag && eintrag.bild && eintrag.bildHover) {
      return `<span class="bild-wechsel ${klasse || ""}"><img class="bild bild-normal" src="${esc(eintrag.bild)}" alt=""><img class="bild bild-blau" src="${esc(eintrag.bildHover)}" alt=""></span>`;
    }
    if (eintrag && eintrag.bild) return `<img class="bild ${eintrag.grau ? "bild-grau" : ""} ${klasse || ""}" src="${esc(eintrag.bild)}" alt="">`;
    return `<span class="icon ${klasse || ""}" aria-hidden="true">${eintrag ? eintrag.icon : ""}</span>`;
  }
  function toolChip(id) {
    const t = TOOLS[id];
    const s = t.bild ? `<img class="chip-bild" src="${esc(t.bild)}" alt="">` : t.icon;
    return `<a class="chip" href="#/tool/${id}" title="Alle Ideen mit ${esc(t.name)}">${s} ${esc(t.name)}</a>`;
  }

  /* ---------- Karte ---------- */
  function karte(l, opt = {}) {
    const prinzip = prinzipVon(l.nr);
    const gemerkt = l.nr in vorhaben;
    const offen = opt.offen !== false;
    const id = "k-" + l.nr.replace(".", "-");

    const kiHtml = l.ki.map((a) => {
      let klasse = "";
      if (opt.tool) klasse = a.tools.includes(opt.tool) ? "treffer" : "gedimmt";
      return `<div class="ki-absatz ${klasse}">
        <div class="chips">${a.tools.map(toolChip).join("")}</div>
        <p>${esc(a.text)}</p>
      </div>`;
    }).join("");

    const extra =
      (l.hinweis ? `<p class="hinweis"><strong>Hinweis:</strong> ${esc(l.hinweis)}</p>` : "") +
      (l.links ? `<p class="links">${l.links.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.text)} ↗</a>`).join("<br>")}</p>` : "");

    const titelBlock = `
      <p class="bereich">${esc(prinzip.name)}</p>
      <h3>${esc(l.titel)}</h3>`;

    return `<article class="karte" data-prinzip="${prinzip.id}" id="${id}">
      <div class="karte-kopf">
        <span class="nr">${esc(l.nr)}</span>
        <div class="karte-titel">
          ${opt.aufklappbar
            ? `<button class="aufklappen" aria-expanded="${offen}" aria-controls="${id}-inhalt">${titelBlock}
                 <span class="pfeil">${offen ? "▲ Ideen ausblenden" : "▼ Ideen anzeigen"}</span></button>`
            : titelBlock}
        </div>
        <button class="stern" data-stern="${esc(l.nr)}" aria-pressed="${gemerkt}"
          aria-label="${gemerkt ? "Aus Mein Vorhaben entfernen" : "In Mein Vorhaben merken"}: ${esc(l.nr)}">
          ${gemerkt ? "★ Gemerkt" : "☆ Merken"}
        </button>
      </div>
      <div class="karte-inhalt" id="${id}-inhalt" ${offen ? "" : "hidden"}>
        <div class="feld alltag">
          <h4>Im Alltag</h4>
          <p>${esc(l.alltag)}</p>
        </div>
        <div class="feld">
          <h4>Mit KI und digitalen Tools</h4>
          ${kiHtml}
          ${extra}
        </div>
      </div>
    </article>`;
  }

  /* ---------- Seiten ---------- */
  function seiteStart() {
    return `
      <h2>Wo möchtest du ansetzen?</h2>
      <p class="lead">Finde neue Ideen für deinen Unterricht: Starte entweder bei einer Situation aus dem Schulalltag
        oder direkt bei einem KI-Tool. Sammle passende Ansätze und nutze sie als praktischen Spickzettel.</p>
      <div class="tueren">
        <a class="tuer" href="#/situation">
          ${symbol(STARTSEITE.tuerSituation, "tuer-icon")}
          <strong>Unterrichtssituation wählen</strong>
          <span>Wähle eine konkrete Herausforderung oder Lernbarriere aus deinem Unterricht und erhalte passende UDL-Leitlinien und Ideen.</span>
        </a>
        <a class="tuer" href="#/tool">
          ${symbol(STARTSEITE.tuerTool, "tuer-icon")}
          <strong>KI-Tools gezielt einsetzen</strong>
          <span>Wähle ein KI-Tool aus und entdecke, wie es dich bei der Umsetzung von UDL im Unterricht unterstützt.</span>
        </a>
        <a class="tuer" href="#/alle">
          ${symbol(STARTSEITE.tuerAlle, "tuer-icon")}
          <strong>UDL-Leitlinien entdecken</strong>
          <span>Alle 36 UDL-Leitlinien übersichtlich zum Aufklappen mit konkreten Ideen für den Alltag sowie für KI und digitale Tools.</span>
        </a>
      </div>
      <div class="ueberraschung">
        <span><strong>Lust auf eine Überraschung?</strong><br>Zeig mir eine zufällige Idee.</span>
        <button class="wuerfel-knopf" data-wuerfel aria-label="Drehrad drehen: zufällige Idee zeigen">${drehrad("zufall-icon")}</button>
      </div>`;
  }

  function seiteSituationen() {
    return `
      <h2>Was beschäftigt dich?</h2>
      <p class="lead">Wähle die Situation, die am besten passt. Du siehst danach die passenden Leitlinien mit Ideen für den Alltag und für KI-Tools.</p>
      <div class="kacheln">
        ${SITUATIONEN.map((s) => `
          <a class="kachel" href="#/situation/${s.id}">
            ${s.bild
              ? `<span class="bild-wechsel">${symbol(s, "bild-normal")}<img class="bild bild-blau" src="${esc(s.bild.replace("bilder/", "bilder/blau/"))}" alt=""></span>`
              : symbol(s)}
            <span>${esc(s.text)}<small>${anzahlText(s.leitlinien.length)}</small></span>
          </a>`).join("")}
      </div>`;
  }

  function seiteSituation(id) {
    const s = SITUATIONEN.find((x) => x.id === id);
    if (!s) return seiteSituationen();
    return `
      <p class="brotkrumen"><a href="#/situation">← Alle Situationen</a></p>
      <h2>${symbol(s, "titel-bild")} ${esc(s.text)}</h2>
      <p class="lead">Diese ${s.leitlinien.length} Leitlinien helfen hier besonders. Merke dir, was du ausprobieren möchtest.</p>
      <div class="karten">${s.leitlinien.map((nr) => nachNr[nr]).filter(Boolean).map((l) => karte(l)).join("")}</div>
      ${weiterKnoepfe()}`;
  }

  function anzahlFuerTool(id) {
    return LEITLINIEN.filter((l) => l.ki.some((a) => a.tools.includes(id))).length;
  }

  function seiteTools() {
    return `
      <h2>Wofür eignet sich welches KI-Tool?</h2>
      <p class="lead">Wähle ein KI-Tool. Du siehst alle UDL-Leitlinien, bei denen es dich unterstützt. Die passenden Ideen für KI und digitale Tools sind jeweils hervorgehoben.</p>
      <div class="kacheln">
        ${Object.entries(TOOLS).map(([id, t]) => `
          <a class="kachel" href="#/tool/${id}">
            ${symbol(t)}
            <span>${esc(t.name)}<small>${esc(t.beschreibung)}</small><small>${anzahlText(anzahlFuerTool(id))}</small></span>
          </a>`).join("")}
      </div>
      <div class="ki-warnung" role="note">
        <p>Der Einsatz von KI-Tools im Bildungskontext muss stets unter Beachtung des Datenschutzes und der ethischen Verantwortung erfolgen. Der Mensch bleibt die entscheidende Instanz: KI kann bei der Strukturierung oder Analyse von Daten unterstützen, doch die Ergebnisse müssen zwingend kritisch hinterfragt und geprüft werden. KI-Tools sind fehleranfällig.</p>
        <span class="ki-warnung-zeichen" aria-hidden="true">!</span>
      </div>`;
  }

  function seiteTool(id) {
    const t = TOOLS[id];
    if (!t) return seiteTools();
    const liste = LEITLINIEN.filter((l) => l.ki.some((a) => a.tools.includes(id)));
    return `
      <p class="brotkrumen"><a href="#/tool">← Alle Tools</a></p>
      <h2>${symbol(t, "titel-bild")} ${esc(t.titel || t.name)}</h2>
      <p class="lead">${esc(t.text || t.beschreibung)}</p>
      ${t.links && t.links.length ? `<p class="tool-links">${t.links.length > 1 ? "Links" : "Link"}: ${t.links
        .map((k) => `<a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.text)}</a>`).join(" | ")}</p>` : ""}
      <div class="karten">${liste.map((l) => karte(l, { tool: id, aufklappbar: true, offen: true })).join("")}</div>
      ${weiterKnoepfe()}`;
  }

  function seiteAlle() {
    return `
      <h2>Alle Leitlinien</h2>
      <p class="lead">36 Leitlinien in 9 Bereichen. Klicke auf eine Leitlinie, um die Ideen zu sehen.</p>
      <div class="knopfreihe">
        <button class="knopf leise klein" data-alle="auf">Alle aufklappen</button>
        <button class="knopf leise klein" data-alle="zu">Alle zuklappen</button>
      </div>
      ${PRINZIPIEN.map((p) => `
        <section class="prinzip">
          <div class="prinzip-kopf" style="background:var(--${p.id})">
            <h2>${esc(p.name)}</h2><span>${esc(p.untertitel)}</span>
          </div>
          ${p.bereiche.map((b) => `
            <h3 class="bereich-titel">${esc(BEREICHE[b])} (${b})</h3>
            <div class="karten">
              ${LEITLINIEN.filter((l) => bereichVon(l.nr) === b).map((l) => karte(l, { aufklappbar: true, offen: false })).join("")}
            </div>`).join("")}
        </section>`).join("")}`;
  }

  function seiteIdee(nr) {
    let l = nachNr[nr];
    if (!l) {
      const zufall = LEITLINIEN[Math.floor(Math.random() * LEITLINIEN.length)];
      location.replace("#/idee/" + zufall.nr);
      return null;
    }
    return `
      <h2>${drehrad("titel-bild")} Deine Überraschungs-Idee</h2>
      <p class="lead">Passt sie zu deinem Unterricht? Merke sie dir oder ziehe eine neue.</p>
      <div class="karten">${karte(l)}</div>
      <div class="knopfreihe">
        <button class="knopf" data-neue-idee>Noch eine Idee</button>
        <a class="knopf leise" href="#/vorhaben">☆ Mein Vorhaben ansehen</a>
      </div>`;
  }

  function weiterKnoepfe() {
    const n = Object.keys(vorhaben).length;
    return `<div class="knopfreihe">
      <a class="knopf" href="#/vorhaben">☆ Mein Vorhaben ansehen${n ? ` (${n})` : ""}</a>
      <a class="knopf leise" href="#/">Zurück zum Start</a>
    </div>`;
  }

  function seiteVorhaben() {
    const eintraege = Object.keys(vorhaben)
      .filter((nr) => nachNr[nr])
      .sort((a, b) => LEITLINIEN.indexOf(nachNr[a]) - LEITLINIEN.indexOf(nachNr[b]));

    if (!eintraege.length) {
      return `
        <h2>☆ Mein Vorhaben</h2>
        <div class="leer">
          <p><strong>Noch nichts gemerkt.</strong></p>
          <p>Klicke bei einer Idee auf «☆ Merken». Sie erscheint dann hier.</p>
          <div class="knopfreihe" style="justify-content:center">
            <a class="knopf" href="#/situation">Situation wählen</a>
            <a class="knopf leise" href="#/tool">Tool wählen</a>
          </div>
        </div>`;
    }

    return `
      <h2>☆ Mein Vorhaben</h2>
      <p class="lead">Ordne jede gemerkte Idee ein. Auf dem Spickzettel stehen die Ideen «Probiere ich als Nächstes» mit allen Details.
        Deine Auswahl bleibt in diesem Browser gespeichert.</p>
      <div class="vorhaben-liste">
        ${eintraege.map((nr) => {
          const l = nachNr[nr];
          const p = prinzipVon(nr);
          return `<div class="vorhaben-eintrag">
            <span class="nr" style="--prinzip-farbe:var(--${p.id})">${esc(nr)}</span>
            <h3><a href="#/leitlinie/${esc(nr)}">${esc(l.titel)}</a></h3>
            <button class="knopf leise klein entfernen" data-stern="${esc(nr)}" aria-label="${esc(nr)} entfernen">✕ Entfernen</button>
            <fieldset class="ampel">
              <legend>Stand für ${esc(nr)}</legend>
              ${AMPEL.map((a) => `
                <label class="wahl-${a.id}"><input type="radio" name="ampel-${esc(nr)}" value="${a.id}" data-ampel="${esc(nr)}" ${vorhaben[nr] === a.id ? "checked" : ""}>
                  <svg class="ampel-stern" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg> ${a.label}</label>`).join("")}
            </fieldset>
          </div>`;
        }).join("")}
      </div>
      <div class="knopfreihe">
        <button class="knopf" data-drucken>🖨️ Spickzettel drucken / als PDF</button>
        <button class="knopf leise" data-leeren>Alles löschen</button>
      </div>`;
  }

  function seiteLeitlinie(nr) {
    const l = nachNr[nr];
    if (!l) return seiteAlle();
    return `
      <p class="brotkrumen"><a href="#/vorhaben">← Mein Vorhaben</a> · <a href="#/alle">Alle Leitlinien</a></p>
      <div class="karten">${karte(l)}</div>`;
  }

  /* ---------- Spickzettel ---------- */
  function baueSpickzettel() {
    const nrs = LEITLINIEN.map((l) => l.nr).filter((nr) => nr in vorhaben);
    const gruppe = (status) => nrs.filter((nr) => vorhaben[nr] === status).map((nr) => nachNr[nr]);
    const naechstes = gruppe("gelb"), schon = gruppe("gruen"), spaeter = gruppe("grau");
    const datum = new Date().toLocaleDateString("de-CH", { day: "numeric", month: "long", year: "numeric" });

    const kurzListe = (titel, liste) => liste.length
      ? `<section class="sz-gruppe"><h2>${titel}</h2><ul class="sz-kurz">${liste.map((l) => `<li>${esc(l.nr)} ${esc(l.titel)}</li>`).join("")}</ul></section>`
      : "";

    document.getElementById("spickzettel").innerHTML = `
      <div class="sz-kopf">
        <h1>Mein UDL-Vorhaben</h1>
        <p>UDL-Praxisfinder · ${datum}</p>
      </div>
      ${naechstes.length ? `<section class="sz-gruppe"><h2>🟡 Probiere ich als Nächstes</h2>
        ${naechstes.map((l) => `<div class="sz-eintrag">
          <h3>${esc(l.nr)} ${esc(l.titel)}</h3>
          <p><span class="sz-label">Im Alltag:</span> ${esc(l.alltag)}</p>
          ${l.ki.map((a) => `<p><span class="sz-label">${a.tools.map((t) => TOOLS[t].name).join(", ")}:</span> ${esc(a.text)}</p>`).join("")}
          <p class="sz-label">Meine Notiz:</p><div class="sz-notiz"></div>
        </div>`).join("")}</section>` : ""}
      ${kurzListe("🟢 Mache ich schon", schon)}
      ${kurzListe("⚪ Später", spaeter)}
      <p class="sz-fuss">Struktur nach CAST Universal Design for Learning Guidelines 3.0 (© CAST 2024, udlguidelines.cast.org).</p>`;
  }

  /* ---------- Navigation ---------- */
  function zeige() {
    const teile = (location.hash.replace(/^#\/?/, "") || "").split("/");
    const [seite, param] = [teile[0] || "start", decodeURIComponent(teile[1] || "")];

    let html;
    switch (seite) {
      case "situation": html = param ? seiteSituation(param) : seiteSituationen(); break;
      case "tool": html = param ? seiteTool(param) : seiteTools(); break;
      case "alle": html = seiteAlle(); break;
      case "idee": html = seiteIdee(param); break;
      case "vorhaben": html = seiteVorhaben(); break;
      case "leitlinie": html = seiteLeitlinie(param); break;
      default: html = seiteStart();
    }
    if (html === null) return;
    inhalt.innerHTML = html;

    const navZiel = seite === "idee" ? "start" : seite === "leitlinie" ? "vorhaben" : seite;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === navZiel) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    inhalt.focus({ preventScroll: true });
  }

  /* ---------- Klicks ---------- */
  inhalt.addEventListener("click", (e) => {
    const stern = e.target.closest("[data-stern]");
    if (stern) {
      const nr = stern.dataset.stern;
      if (nr in vorhaben) { delete vorhaben[nr]; meldung(`${nr} entfernt`); }
      else { vorhaben[nr] = "gelb"; meldung(`${nr} gemerkt ★`); }
      speichere();
      if (location.hash.startsWith("#/vorhaben")) { zeige(); return; }
      const gemerkt = nr in vorhaben;
      document.querySelectorAll(`.stern[data-stern="${nr}"]`).forEach((b) => {
        b.setAttribute("aria-pressed", gemerkt);
        b.textContent = gemerkt ? "★ Gemerkt" : "☆ Merken";
        b.setAttribute("aria-label", `${gemerkt ? "Aus Mein Vorhaben entfernen" : "In Mein Vorhaben merken"}: ${nr}`);
      });
      return;
    }

    const auf = e.target.closest(".aufklappen");
    if (auf) { klappe(auf, auf.getAttribute("aria-expanded") !== "true"); return; }

    const alle = e.target.closest("[data-alle]");
    if (alle) { document.querySelectorAll(".aufklappen").forEach((b) => klappe(b, alle.dataset.alle === "auf")); return; }

    // Drehrad drehen, nach 3 Sekunden zur zufälligen Idee wechseln
    if (e.target.closest("[data-wuerfel]")) {
      e.preventDefault();
      const kasten = document.querySelector(".ueberraschung");
      if (!kasten || kasten.classList.contains("rollt")) return;
      const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Zuerst die Idee wählen, dann das Rad so drehen, dass der Pfeil auf ihrer Farbe landet:
      // Felder 0/1 Grün (Engagement), 2/3 Violett (Repräsentation), 4/5 Blau (Handlung & Ausdruck), dann nochmals
      const idee = LEITLINIEN[Math.floor(Math.random() * LEITLINIEN.length)];
      const start = { engagement: 0, repraesentation: 2, ausdruck: 4 }[prinzipVon(idee.nr).id];
      const feld = start + Math.floor(Math.random() * 2) + (Math.random() < 0.5 ? 0 : 6);
      const winkel = feld * 30 + 5 + Math.random() * 20; // nicht genau auf einer Feldgrenze
      kasten.style.setProperty("--ende", (1440 + 360 - winkel) + "deg");
      kasten.classList.add("rollt");
      meldung("Das Rad dreht sich …");
      setTimeout(() => { location.hash = "#/idee/" + idee.nr; }, ruhig ? 300 : 3000);
      return;
    }

    if (e.target.closest("[data-neue-idee]")) {
      const jetzt = location.hash.split("/")[2];
      let neu;
      do { neu = LEITLINIEN[Math.floor(Math.random() * LEITLINIEN.length)].nr; } while (neu === jetzt);
      location.hash = "#/idee/" + neu;
      return;
    }

    if (e.target.closest("[data-drucken]")) { baueSpickzettel(); window.print(); return; }

    if (e.target.closest("[data-leeren]")) {
      if (confirm("Alle gemerkten Ideen löschen?")) { vorhaben = {}; speichere(); zeige(); }
    }
  });

  inhalt.addEventListener("change", (e) => {
    const r = e.target.closest("[data-ampel]");
    if (r) { vorhaben[r.dataset.ampel] = r.value; speichere(); }
  });

  function klappe(knopf, offen) {
    knopf.setAttribute("aria-expanded", offen);
    document.getElementById(knopf.getAttribute("aria-controls")).hidden = !offen;
    knopf.querySelector(".pfeil").textContent = offen ? "▲ Ideen ausblenden" : "▼ Ideen anzeigen";
  }

  // Spickzettel auch bei Strg+P aktuell halten
  window.addEventListener("beforeprint", baueSpickzettel);
  window.addEventListener("hashchange", zeige);
  // Änderungen aus einem anderen Tab übernehmen
  window.addEventListener("storage", (e) => { if (e.key === SPEICHER_KEY) { vorhaben = ladeVorhaben(); aktualisiereZaehler(); } });

  aktualisiereZaehler();
  zeige();
})();
