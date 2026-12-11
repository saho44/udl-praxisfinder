/* UDL-Kompass – Ablauf der Seite (keine Server, keine Datenbank) */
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
  function symbol(eintrag, klasse) {
    if (eintrag && eintrag.bild) return `<img class="bild ${klasse || ""}" src="${esc(eintrag.bild)}" alt="">`;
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
      <h2>Wo möchtest du heute ansetzen?</h2>
      <p class="lead">Finde neue Ideen für deinen Unterricht: Starte entweder bei einer Situation aus dem Schulalltag
        oder direkt bei einem Tool. Sammle passende Ansätze und nutze sie als praktischen Spickzettel.</p>
      <div class="tueren">
        <a class="tuer" href="#/situation">
          ${symbol(STARTSEITE.tuerSituation, "tuer-icon")}
          <strong>Was beschäftigt dich?</strong>
          <span>Wähle eine Situation aus deinem Unterricht und erhalte passende Leitlinien und Ideen.</span>
        </a>
        <a class="tuer" href="#/tool">
          ${symbol(STARTSEITE.tuerTool, "tuer-icon")}
          <strong>Was kann ich mit … machen?</strong>
          <span>Wähle ein Tool wie Gemini Notebook oder fobizz und sieh, wofür es sich eignet.</span>
        </a>
        <a class="tuer" href="#/alle">
          ${symbol(STARTSEITE.tuerAlle, "tuer-icon")}
          <strong>Alle Leitlinien entdecken</strong>
          <span>Die 36 Leitlinien in 9 Bereichen, zum Aufklappen und Stöbern.</span>
        </a>
      </div>
      <div class="ueberraschung">
        <span><strong>Lust auf eine Überraschung?</strong><br>Zeig mir eine zufällige Idee.</span>
        <button class="wuerfel-knopf" data-wuerfel aria-label="Würfeln: zufällige Idee zeigen">${symbol(STARTSEITE.zufall, "zufall-icon")}</button>
      </div>`;
  }

  function seiteSituationen() {
    return `
      <h2>Was beschäftigt dich?</h2>
      <p class="lead">Wähle die Situation, die am besten passt. Du siehst danach die passenden Leitlinien mit Ideen für den Alltag und für KI-Tools.</p>
      <div class="kacheln">
        ${SITUATIONEN.map((s) => `
          <a class="kachel" href="#/situation/${s.id}">
            ${symbol(s)}
            <span>${esc(s.text)}<small>${s.leitlinien.length} Leitlinien</small></span>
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
      <h2>Was kann ich mit … machen?</h2>
      <p class="lead">Wähle ein Tool. Du siehst alle Leitlinien, bei denen es dich unterstützt. Der passende Absatz ist jeweils hervorgehoben.</p>
      <div class="kacheln">
        ${Object.entries(TOOLS).map(([id, t]) => `
          <a class="kachel" href="#/tool/${id}">
            ${symbol(t)}
            <span>${esc(t.name)}<small>${esc(t.beschreibung)} · ${anzahlFuerTool(id)} Leitlinien</small></span>
          </a>`).join("")}
      </div>`;
  }

  function seiteTool(id) {
    const t = TOOLS[id];
    if (!t) return seiteTools();
    const liste = LEITLINIEN.filter((l) => l.ki.some((a) => a.tools.includes(id)));
    return `
      <p class="brotkrumen"><a href="#/tool">← Alle Tools</a></p>
      <h2>${symbol(t, "titel-bild")} Was kann ich mit ${esc(t.name)} machen?</h2>
      <p class="lead">${liste.length} Leitlinien. ${t.url ? `Zum Tool: <a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.url.replace("https://", ""))} ↗</a>` : esc(t.beschreibung)}</p>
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
      <h2>🎲 Deine Überraschungs-Idee</h2>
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
                <label><input type="radio" name="ampel-${esc(nr)}" value="${a.id}" data-ampel="${esc(nr)}" ${vorhaben[nr] === a.id ? "checked" : ""}>
                  <span class="punkt ${a.id}" aria-hidden="true"></span> ${a.label}</label>`).join("")}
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
        <p>UDL-Kompass · ${datum}</p>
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

    // Würfel schütteln, nach 3 Sekunden zur zufälligen Idee wechseln
    if (e.target.closest("[data-wuerfel]")) {
      e.preventDefault();
      const kasten = document.querySelector(".ueberraschung");
      if (!kasten || kasten.classList.contains("rollt")) return;
      const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      kasten.classList.add("rollt");
      meldung("Es wird gewürfelt …");
      setTimeout(() => { location.hash = "#/idee"; }, ruhig ? 300 : 3000);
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
