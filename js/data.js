/*
  UDL-Praxisfinder – Inhalte
  ---------------------
  Hier stehen alle Texte. Zum Ändern einfach den Text zwischen den
  Anführungszeichen "..." anpassen und die Seite neu laden.

  Aufbau einer Leitlinie:
    nr      Nummer nach CAST UDL Guidelines 3.0 (z. B. "7.2")
    titel   eigene Formulierung der Leitlinie
    alltag  Umsetzung im Unterrichtsalltag
    ki      Liste von Absätzen; "tools" sagt, welche Werkzeuge gemeint sind
    hinweis (optional) Zusatzbemerkung
    links   (optional) weiterführende Links
*/

const PRINZIPIEN = [
  { id: "engagement", name: "Engagement", untertitel: "Warum lernen wir?", bereiche: [7, 8, 9] },
  { id: "repraesentation", name: "Repräsentation", untertitel: "Was lernen wir?", bereiche: [1, 2, 3] },
  { id: "ausdruck", name: "Handlung & Ausdruck", untertitel: "Wie lernen wir?", bereiche: [4, 5, 6] },
];

const BEREICHE = {
  1: "Entwickle Optionen zur Förderung von Wahrnehmung.",
  2: "Entwickle Optionen zum Verständnis von Sprache und Symbolen.",
  3: "Entwickle Optionen zum Wissensaufbau.",
  4: "Entwickle Optionen für den Zugang zu Lernmaterial und Lernumgebung.",
  5: "Biete verschiedene Optionen für Ausdruck und Kommunikation.",
  6: "Entwickle Optionen für die Strategieentwicklung.",
  7: "Entwickle Optionen zur Berücksichtigung individueller Interessen und Identitäten.",
  8: "Entwickle Optionen zur Aufrechterhaltung von Anstrengung und Ausdauer.",
  9: "Entwickle Optionen zur Förderung emotionaler Kompetenz.",
};

/*
  EIGENE BILDER statt Icons
  -------------------------
  Bild in den Ordner "bilder" legen (am besten PNG mit transparentem
  Hintergrund, quadratisch, ca. 300 x 300 px) und hier oder bei einem
  Tool bzw. einer Situation eintragen:   bild: "bilder/dateiname.png"
  Ist kein Bild eingetragen, erscheint das Icon (icon: "...").
*/
const STARTSEITE = {
  // bildHover: erscheint, wenn die Maus über der Karte ist (Rahmen wird blau)
  tuerSituation: { icon: "🧭", bild: "bilder/unterrichtssituation-schwarz.png", bildHover: "bilder/unterrichtssituation.png" },
  tuerTool:      { icon: "🧰", bild: "bilder/ki-chip-schwarz.png", bildHover: "bilder/ki-chip.png" },
  // grau: true -> Bild ist grau und wird farbig, wenn die Maus über der Karte ist
  tuerAlle:      { icon: "🗂️", bild: "bilder/leitlinien-raster.webp", grau: true },
  zufall:        { icon: "🎲", bild: "bilder/wuerfel.png" },
};

const TOOLS = {
  // titel: Überschrift auf der Tool-Seite (sonst name) · text: Erklärung auf der Tool-Seite
  // links: Liste von Links, die auf der Tool-Seite angezeigt werden
  chatbot: {
    name: "Chatbots", icon: "💬", bild: "bilder/tool-chatbot.png", beschreibung: "Z. B. Copilot, ChatGPT, Gemini, Claude, Mistral",
    text: "KI-Chatbots beantworten Fragen, schreiben oder vereinfachen Texte und generieren im Dialog passende Unterrichtsideen. Sie eignen sich vielseitig zum Differenzieren, Übersetzen und Vorbereiten von Materialien.",
    links: [
      { text: "ChatGPT", url: "https://chatgpt.com/" },
      { text: "Claude", url: "https://claude.ai/" },
      { text: "Copilot", url: "https://copilot.microsoft.com/" },
      { text: "Gemini", url: "https://gemini.google.com/" },
      { text: "Mistral", url: "https://chat.mistral.ai/" },
    ],
  },
  ludia: {
    name: "Ludia", icon: "🎲", bild: "bilder/tool-ludia.png", beschreibung: "KI-Chatbot speziell für UDL",
    text: "Ludia ist ein kostenloser KI-Chatbot, der speziell auf die UDL-Leitlinien (Universal Design for Learning) trainiert wurde. Er hilft Lehrpersonen gezielt dabei, Lernbarrieren im Unterricht abzubauen und inklusive Lernsettings zu planen.",
    links: [{ text: "poe.com/Ludia", url: "https://poe.com/Ludia" }],
  },
  schabi: {
    name: "schabi", icon: "🏫", bild: "bilder/tool-schabi.png", beschreibung: "KI-Werkzeuge und Klassenseiten",
    text: "Schabi ist eine Schweizer Lernplattform, mit der Lehrpersonen übersichtliche Klassenseiten, Linksammlungen und Übungen erstellen können. Ergänzend bietet die Plattform datenschutzkonforme KI-Werkzeuge speziell für den Schulalltag.",
    links: [{ text: "schabi.ch", url: "https://schabi.ch" }],
  },
  fobizz: {
    name: "fobizz", icon: "🧰", bild: "bilder/tool-fobizz.png", beschreibung: "KI-Werkzeuge und digitale Tafel",
    text: "fobizz ist eine datenschutzkonforme Bildungsplattform für Schulen mit digitalen Tafeln, Arbeitsblättern und integrierten KI-Werkzeugen. Lehrpersonen können damit Materialien erstellen, anpassen und direkt mit der Klasse teilen.",
    links: [{ text: "fobizz.com", url: "https://fobizz.com" }],
  },
  notebooklm: {
    name: "Gemini Notebook", icon: "📓", bild: "bilder/tool-gemini-notebook.png", beschreibung: "Quellen zusammenfassen, Audio, Mindmaps",
    text: "Dieses KI-Notizbuch verarbeitet eigene Quellen wie PDFs, Texte oder Webseiten und erstellt daraus Zusammenfassungen, Mindmaps oder Audio-Übersichten. Die Antworten basieren ausschliesslich auf den hochgeladenen Dokumenten.",
    links: [{ text: "notebooklm.google.com", url: "https://notebooklm.google.com" }],
  },
  napkin: {
    name: "Napkin", icon: "✏️", bild: "bilder/tool-napkin.png", beschreibung: "Texte visuell darstellen",
    text: "Napkin verwandelt geschriebene Texte per Klick in übersichtliche Grafiken, Diagramme und visuelle Skizzen. So lassen sich komplexe Zusammenhänge schnell und verständlich für Lernende aufbereiten.",
    links: [{ text: "napkin.ai", url: "https://napkin.ai" }],
  },
  weitere:    { name: "Weitere", icon: "➕", bild: "bilder/tool-weitere.png", beschreibung: "Gebärdensprache, Untertitel" },
};

const LEITLINIEN = [
  // ---------- Bereich 7 ----------
  {
    nr: "7.1",
    titel: "Optimiere Wahlmöglichkeiten und Autonomie.",
    alltag: "Choice Boards, die Wahlmöglichkeiten für verschiedene Lernphasen (Eintauchen, Üben, Dokumentieren) bieten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Inhalte für ein Choice Board zu verschiedenen Lernphasen (Eintauchen, Üben, Dokumentieren) erstellen, die anschliessend auf einer Anzeigeplattform präsentiert werden können, z. B. als Klassenseite mit schabi oder als Digitale Tafel mit fobizz." },
    ],
    hinweis: "Choice Boards selbst sind Anzeigeplattformen und keine KI-gestützten Tools.",
  },
  {
    nr: "7.2",
    titel: "Optimiere den Lebensweltbezug (Relevanz, Bedeutung und Authentizität).",
    alltag: "Aufgaben an Alltagssituationen, aktuelle Themen oder Lebenswelt anknüpfen.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Aufgaben entwickeln, die an Alltagssituationen, aktuelle Themen oder die Lebenswelt der Lernenden anknüpfen, etwa durch Bezüge zu eigenen Erfahrungen, aktuellen Ereignissen oder Interessen der Klasse." },
    ],
  },
  {
    nr: "7.3",
    titel: "Fördere Freude und Spiel.",
    alltag: "Rätsel, Rollen, spielerische Einstiege, Missionskarten oder kreative Szenarien formulieren.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Rätsel, Rollen, spielerische Einstiege, Missionskarten oder kreative Szenarien erstellen. Dabei können Ideen formuliert, Inhalte an Thema, Niveau und Altersstufe angepasst und unterschiedliche Varianten für verschiedene Lernvoraussetzungen entwickelt werden." },
    ],
  },
  {
    nr: "7.4",
    titel: "Beachte bei der Gestaltung der Lernumgebung Vorurteile, Bedrohungen und Ablenkungen.",
    alltag: "Materialien auf mögliche Trigger, stereotype Darstellungen und kognitive Überlastung prüfen und reizärmere Varianten erstellen.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Materialien auf mögliche Trigger, stereotype Darstellungen und kognitive Überlastung prüfen. Texte, Aufgaben oder Bildbeschreibungen können analysiert und in einer klareren oder reizärmeren Form überarbeitet werden." },
    ],
  },

  // ---------- Bereich 8 ----------
  {
    nr: "8.1",
    titel: "Thematisiere Zielsetzungen.",
    alltag: "Lernziele in verständliche Sprache übersetzen, in überschaubare Teilschritte gliedern und passende Erfolgskriterien-Formulierungen entwickeln.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mithilfe von Chatbots oder Ludia können Lernziele für die Unterrichtsvorbereitung in eine verständliche Sprache übersetzt und passende Erfolgskriterien sowie „Heute kannst du ...“-Formulierungen entwickelt werden. Chatbots helfen dabei, fachliche Ziele zu vereinfachen, in klare Teilschritte zu gliedern und so zu formulieren, dass sie für Lernende gut nachvollziehbar sind." },
    ],
  },
  {
    nr: "8.2",
    titel: "Optimiere das Niveau von Herausforderung und Unterstützung.",
    alltag: "Aufgaben mit unterschiedlicher Komplexität oder Schwierigkeit und unterschiedliche Hilfestellungen anbieten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Aufgaben in unterschiedlich anspruchsvollen Versionen erstellen und gezielt mit Unterstützungen wie Scaffolds, Hilfekarten, Satzanfängen, Zwischenschritten oder Zusatzimpulsen ergänzen. So können Anforderungen angepasst, Denkwege sichtbar gemacht und passende Hilfen für unterschiedliche Lernvoraussetzungen bereitgestellt werden." },
    ],
  },
  {
    nr: "8.3",
    titel: "Fördere Zusammenarbeit, Interdependenz und kollektives Lernen.",
    alltag: "Gruppenrollen, Gesprächsimpulse, kooperative Arbeitsformen und Arbeitsaufträge für Teamarbeit gestalten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Gruppenrollen, Gesprächsimpulse, kooperative Arbeitsformen (z. B. Kooperationsskripts) und Arbeitsaufträge für Teamarbeit erstellen und an Thema, Altersstufe oder Anforderungsniveau anpassen. So entstehen Lernsettings, in denen miteinander und voneinander gelernt, Verantwortung übernommen, unterschiedliche Perspektiven eingebracht und sich gegenseitig unterstützt wird." },
    ],
  },
  {
    nr: "8.4",
    titel: "Fördere Zugehörigkeit und Gemeinschaft.",
    alltag: "Klassenregeln in verständlicher Sprache, Begrüssungsrituale, Partnerformate und inklusive Gesprächsnormen vorbereiten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Klassenregeln in verständlicher Sprache, Begrüssungsrituale, Partnerformate und inklusive Gesprächsnormen formulieren und gezielt an Alter, Thema oder Lerngruppe anpassen. So entstehen Orientierungshilfen, die Zugehörigkeit, Beteiligung und respektvolle Kommunikation stärken, unterstützt durch unterschiedliche Sprachversionen, konkrete Beispiele und Satzanfänge, die Lernenden helfen, sich einzubringen und sich als Teil der Gemeinschaft zu erleben." },
    ],
  },
  {
    nr: "8.5",
    titel: "Biete handlungsorientiertes Feedback.",
    alltag: "Feedbackraster, Feedforward-Sätze, Beobachtungskriterien und exemplarische Rückmeldungen vorbereiten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Feedbackraster, Feedforward-Sätze, Beobachtungskriterien und exemplarische Rückmeldungen erstellen und an Lernziele, Aufgabenformate oder Lernvoraussetzungen anpassen. Dabei können Formulierungen so entwickelt werden, dass Lernenden verständliche, konkrete und unterstützende Rückmeldungen gegeben werden können." },
    ],
  },

  // ---------- Bereich 9 ----------
  {
    nr: "9.1",
    titel: "Thematisiere Erwartungen, Überzeugungen und Motivation.",
    alltag: "Erwartungen, Überzeugungen und Motivation so aufgreifen, dass Vertrauen in die eigenen Fähigkeiten, Selbstreflexion und Eigenverantwortung im Lernen gestärkt werden.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Impulse, Reflexionsfragen, Zielkarten oder kurze Schreibanlässe erstellen. Dabei können Formulierungen so angepasst werden, dass Lernende eigene Stärken wahrnehmen, über Herausforderungen nachdenken, realistische Ziele für ihr Lernen entwickeln und Verantwortung für den eigenen Lernprozess übernehmen können." },
    ],
  },
  {
    nr: "9.2",
    titel: "Unterstütze die Entwicklung des Bewusstseins für sich selbst und andere.",
    alltag: "Emotionale Selbstregulation, respektvolle Interaktionen sowie die Wertschätzung eigener und fremder Stärken gezielt fördern.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Reflexionsfragen, Gefühlskarten, Gesprächsimpulse oder kurze Szenarien erstellen. Dabei können alltagsnahe Situationen, passende Formulierungen und einfache Hilfen vorbereitet werden, damit Lernende eigene Gefühle besser wahrnehmen, angemessen reagieren, respektvoll mit anderen umgehen und eigene sowie fremde Stärken wertschätzen können." },
    ],
  },
  {
    nr: "9.3",
    titel: "Animiere zur individuellen und kollektiven Reflexion.",
    alltag: "Zur individuellen und kollektiven Reflexion anregen, Fortschritte sichtbar machen und Fehler als Teil des Lernprozesses einbinden.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Reflexionsfragen, Rückblickkarten, einfache Dokumentationshilfen oder Impulse für gemeinsame Auswertungen erstellen. Dabei können Formulierungen so vorbereitet werden, dass Lernende ihren Lernweg beschreiben, Zwischenschritte wahrnehmen und Fehler als hilfreichen Teil des Lernprozesses einordnen können." },
    ],
  },
  {
    nr: "9.4",
    titel: "Fördere Empathie und Wiedergutmachung.",
    alltag: "Empathie und soziale Verantwortung stärken, Perspektivwechsel gezielt anregen und faire Formen der Konfliktbearbeitung sowie Wiedergutmachung etablieren.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia lassen sich dazu Fallbeispiele, Gesprächsimpulse, Perspektivwechselaufgaben oder einfache Abläufe zur Wiedergutmachung erstellen. Dabei können Situationen so formuliert werden, dass Lernende sich in andere hineinversetzen, Verantwortung für das eigene Handeln übernehmen und faire Wege zur Bearbeitung von Konflikten erkennen können." },
    ],
  },

  // ---------- Bereich 1 ----------
  {
    nr: "1.1",
    titel: "Unterstütze Möglichkeiten zur individuellen Anpassung der Darstellung von Informationen.",
    alltag: "Lernmedien durch einfache Sprache, gekürzte Fassungen, visuelle Elemente und visuelle Struktur aufbereiten.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Texte in einfache Sprache übertragen, gekürzt, gegliedert oder mit Zwischenüberschriften ergänzt werden. Inhalte lassen sich sprachlich, formal und visuell so aufbereiten, dass sie leichter zugänglich sind, zum Beispiel durch klare Absätze, Schlüsselbegriffe, Hervorhebungen, Zusammenfassungen oder Schrittfolgen." },
    ],
  },
  {
    nr: "1.2",
    titel: "Unterstütze verschiedene Möglichkeiten, Informationen aufzunehmen.",
    alltag: "Inhalte multimedial aufbereiten und Alternativen wie Audiofassungen, Kurzzusammenfassungen, Infografiken oder Leitfragen zur Auswahl anbieten.",
    ki: [
      { tools: ["schabi", "fobizz", "notebooklm"], text: "Mit schabi, fobizz oder Gemini Notebook können Informationen in unterschiedliche Darstellungsformen überführt werden, zum Beispiel als Audiofassung, Transkript, Kurzfassung, Mindmap, Infografik, Folienübersicht, Quiz oder Präsentation. So entstehen mehrere Zugänge zum gleichen Inhalt, die je nach Lernvoraussetzungen, Sprache, Aufmerksamkeit oder Arbeitsweise genutzt werden können." },
    ],
  },
  {
    nr: "1.3",
    titel: "Stelle eine Vielfalt von Perspektiven und Identitäten auf authentische Weise dar.",
    alltag: "Beispiele, Fallvignetten und Materialien aus unterschiedlichen Perspektiven vorbereiten und einen Perspektivenvergleich ermöglichen.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia können Beispiele, Fallvignetten, Perspektivvergleiche und Materialien vorbereitet werden, die unterschiedliche Lebenswelten, Erfahrungen und Identitäten sichtbar machen. So lassen sich Themen aus mehreren Blickwinkeln betrachten, Gemeinsamkeiten und Unterschiede erkennen und eigene Deutungen reflektieren." },
    ],
  },

  // ---------- Bereich 2 ----------
  {
    nr: "2.1",
    titel: "Erläutere Vokabeln, Symbole und Sprachstrukturen.",
    alltag: "Fachwortschatz, Symbole und Sprachstrukturen durch visuelle Hilfen, konkrete Beispiele und klare Darstellungsraster verständlich aufbereiten.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Fachbegriffe, Symbole und Sprachstrukturen in einfacher Sprache erklärt, mit Beispielen ergänzt und verständlich aufbereitet werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi oder fobizz können Vokabeln, Symbole und sprachliche Strukturen vereinfacht, mit Beispielsätzen ergänzt und in übersichtlicher Form dargestellt werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können aus vorhandenen Fachtexten oder Quellen Erklärungen, Zusammenfassungen und strukturierte Übersichten zu Vokabeln, Symbolen und Sprachstrukturen erstellt werden." },
    ],
  },
  {
    nr: "2.2",
    titel: "Unterstütze das Entziffern von Texten, mathematischer Notation und Symbolen.",
    alltag: "Texte, mathematische Symbole und Formeln durch Lesehilfen und den gezielten Wechsel von Repräsentationsebenen zugänglich machen.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Texte vereinfacht, Begriffe erklärt, Schlüsselbegriffe herausgearbeitet und Zusammenfassungen erstellt werden. Ausserdem können Symbole oder mathematische Notationen in Worten beschrieben und Inhalte in unterschiedlichen Darstellungsformen formuliert werden, zum Beispiel als sprachliche Erklärung oder als Schrittfolge." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Texte vorgelesen, aus Tonspuren oder Videos Transkripte erstellt, Texte aus Bildern oder PDFs erkannt sowie Inhalte zusammengefasst, übersetzt und vereinfacht werden. Dadurch können Texte, Symbole und teilweise auch mathematische Notationen in unterstützenden Formaten aufbereitet werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Inhalte aus vorhandenen Quellen in unterschiedliche Formate überführt werden, zum Beispiel als Audio-Übersicht, Präsentation, Videoübersicht, Mindmap, Bericht, Karteikarten, Quiz, Infografik oder Datentabelle." },
    ],
  },
  {
    nr: "2.3",
    titel: "Fördere Verständnis und Respekt über verschiedene Sprachen und Dialekte hinweg.",
    alltag: "Sprachliche und kulturelle Vielfalt sichtbar machen, Informationen mehrsprachig bereitstellen sowie Wortschatz durch Übersetzungen, Aussprachehilfen, visuelle Stützen und Translanguaging verständlich aufbereiten.",
    ki: [
      { tools: ["chatbot"], text: "Mithilfe von Chatbots können Begriffe, Redewendungen und Inhalte in verschiedenen Sprachen erklärt, übersetzt und in vereinfachter Form aufbereitet werden. Sie können Informationen in einer verständlichen Sprache vermitteln und Unterschiede zwischen Sprachen aufzeigen." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Audio und Video in Text umgewandelt, Materialien sprachlich angepasst und Texte auch in andere oder in einfache Sprache übertragen werden. Dadurch können Inhalte nicht nur gelesen, sondern auch gehört, mitgelesen und leichter verstanden werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können hochgeladene Quellen in der gewählten Ausgabesprache zusammengefasst, erklärt und als Audio Overview in vielen Sprachen aufbereitet werden." },
    ],
  },
  {
    nr: "2.4",
    titel: "Beachte Vorurteile und Verzerrungen bei der Verwendung von Sprache und Symbolen.",
    alltag: "Vorurteile sowie Sprachbarrieren abbauen, sprachliche Vielfalt wertschätzen, Informationen mehrsprachig bereitstellen und auf diskriminierende Sprache oder Symbole verzichten.",
    ki: [
      { tools: ["chatbot", "schabi", "fobizz"], text: "Mit Chatbots können Texte auf mögliche Vorurteile, diskriminierende Begriffe oder einseitige Formulierungen geprüft und in wertschätzende, einfache oder mehrsprachige Sprache umformuliert werden. Solche textbasierten KI-Funktionen werden bei Schabi und fobizz ausdrücklich für schulische Textarbeit angeboten." },
      { tools: ["weitere"], text: "Ergänzend lassen sich Inhalte in Gebärdensprache bereitstellen, z. B. mit einem Gebärdensprach-Avatar, oder mit Untertiteln versehen, z. B. in PowerPoint." },
    ],
  },
  {
    nr: "2.5",
    titel: "Setze verschiedene Medien zur Veranschaulichung ein.",
    alltag: "Verschiedene Medien einsetzen, Schlüsselbegriffe und Konzepte multiperspektivisch visualisieren sowie Verknüpfungen zwischen Text und Darstellung explizit aufzeigen.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Bilder, einfache Diagramme, Comics oder Storyboards erstellt und Texte mit passenden visuellen Erklärungen verbunden werden. Ausserdem können hochgeladene Bilder, Diagramme oder Schaubilder analysiert und erklärt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Bilder, Audio- und Videodateien sowie Texte miteinander kombiniert und so aufbereitet werden, dass Schlüsselbegriffe und Inhalte in verschiedenen medialen Formen veranschaulicht werden. Dadurch können Informationen auch gehört, gesehen und mit weiteren Darstellungen wie Visualisierungen oder multimedialen Elementen verbunden werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können hochgeladene Quellen zusammengefasst, erklärt und als Audio-Überblick aufbereitet werden. Dadurch können zentrale Inhalte aus Texten zusätzlich in einer anderen medialen Form dargestellt werden." },
      { tools: ["napkin"], text: "Napkin kann genutzt werden, um Texte visuell darzustellen." },
    ],
  },

  // ---------- Bereich 3 ----------
  {
    nr: "3.1",
    titel: "Verknüpfe neue Lerninhalte mit Vorwissen.",
    alltag: "Neue Lerninhalte systematisch mit Vorwissen verknüpfen, indem bestehende Konzepte aktiviert und visuelle Lernelemente wie Advance Organizer, Analogien oder Modelle zum Aufbau von Zusammenhängen eingesetzt werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Vorwissen, Analogien, Beispiele und einfache Advance Organizer gezielt aufbereitet sowie Bilder und Diagramme erklärt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Texte, Bilder, Audio und Video so gebündelt werden, dass bekannte Inhalte zuerst aktiviert und neue Inhalte daran angeknüpft werden können." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können hochgeladene Quellen als Mindmap oder Audio Zusammenfassung aufbereitet werden, damit Vorwissen vor dem Einstieg sichtbar und nutzbar gemacht werden kann." },
    ],
  },
  {
    nr: "3.2",
    titel: "Thematisiere und erforsche Muster, Schlüsselinformationen, Leitideen und Beziehungen.",
    alltag: "Muster, Schlüsselinformationen und Leitideen durch visuelle Hervorhebungen, grafische Organizer und gezielte Hinweise strukturiert verdeutlichen.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Schlüsselbegriffe, Muster und Beziehungen in Texten, Bildern oder Diagrammen gezielt herausgearbeitet und durch einfache Visualisierungen verständlich erklärt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können solche Hervorhebungen mit Text, Audio, Video und Transkripten verbunden werden, sodass Zusammenhänge in verschiedenen medialen Formen sichtbar werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Quellen als Mindmap, Infografik oder Audio-Zusammenfassung aufbereitet werden, damit Leitideen und Beziehungen übersichtlich dargestellt werden können." },
      { tools: ["napkin"], text: "Napkin kann genutzt werden, um Texte visuell darzustellen." },
    ],
  },
  {
    nr: "3.3",
    titel: "Ermögliche verschiedene Formen des Wissens und der Informationsverarbeitung.",
    alltag: "Inhalte in überschaubare Lernschritte gliedern, klare Handlungsmodelle bereitstellen und den Lernprozess durch strukturierende Hilfen sowie fokussierte Zugangswege unterstützen.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Inhalte in Teilschritte zerlegt, Schritt für Schritt erklärt und in unterschiedlichen Formen wie Text, Bild oder Beispiel aufbereitet werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Texte, Bilder, Audio und Video miteinander verbunden sowie Audio und Video in editierbaren Text überführt werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Quellen zusammengefasst, als Mindmap strukturiert oder als Audio-Zusammenfassung aufbereitet werden." },
    ],
  },
  {
    nr: "3.4",
    titel: "Biete Möglichkeiten, um Transfer und Verallgemeinerung zu maximieren.",
    alltag: "Transfer und Verallgemeinerung durch Merkhilfen, Scaffolding und prägnante Concept Maps fördern sowie Gelerntes in variierenden Kontexten vertiefend anwenden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Checklisten, Merkfragen, Wiederholungen, Analogien und Anwendungsbeispiele für neue Situationen erstellt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi können Materialien übersichtlich gesammelt und wiederholt aufgerufen werden, und mit fobizz können aus Texten, Bildern, Videos oder PDFs Podcasts, Audiofassungen und Transkripte für die Wiederholung erzeugt werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können aus Quellen Mindmaps, Lernkarten, Quizze und Audio-Zusammenfassungen erstellt werden, damit Schlüsselideen gesichert und auf neue Aufgaben übertragen werden können." },
      { tools: ["napkin"], text: "Napkin kann genutzt werden, um Texte visuell darzustellen." },
    ],
  },

  // ---------- Bereich 4 ----------
  {
    nr: "4.1",
    titel: "Biete und wertschätze verschiedene Möglichkeiten zur Nutzung von Lernmaterialien und Lernumgebung.",
    alltag: "Zugänge zu Lernumgebungen durch flexibles Tempo, vielfältige Interaktionsformen und multimodale Antwortmöglichkeiten inklusive assistiver Hilfsmittel barrierefrei gestalten.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia können Aufgaben so vorbereitet werden, dass unterschiedliche Bearbeitungswege möglich sind, zum Beispiel schriftlich, mündlich, digital, zeichnerisch oder schrittweise mit Hilfen. Zudem können klare Arbeitsanleitungen, Navigationshilfen, Ablaufpläne oder alternative Antwortformate erstellt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi oder fobizz können Materialien, Links, Aufgaben und Abgabeformen übersichtlich bereitgestellt werden. Dadurch lassen sich Lernumgebungen so strukturieren, dass Inhalte leichter gefunden, bearbeitet und in unterschiedlicher Form eingereicht werden können." },
    ],
  },
  {
    nr: "4.2",
    titel: "Optimiere den Zugang zu barrierefreien Materialien und assistiven Technologien.",
    alltag: "Zugang zu barrierefreien Materialien und assistiven Technologien verbessern, indem Inhalte klar strukturiert, technisch zugänglich aufbereitet und mit Hilfe von Alternativtexten, Untertiteln, Vorlesefunktionen sowie adaptiven Werkzeugen nutzbar gemacht werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Inhalte in verschiedenen Darstellungsformen bereitgestellt werden, zum Beispiel als Text, Bild, visuelle Erklärung oder Audio." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Materialien multimedial aufbereitet werden, sodass unterschiedliche Zugänge stärker berücksichtigt werden können." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Quellen zusammengefasst, erklärt und zusätzlich als Audio dargestellt werden." },
    ],
    hinweis: "KI-Tools können die Vorbereitung zugänglicher Materialien unterstützen. Der eigentliche Einsatz assistiver Technologien wird jedoch meist über Gerätefunktionen, Betriebssysteme, Browser oder spezialisierte Hilfsmittel ermöglicht.",
  },

  // ---------- Bereich 5 ----------
  {
    nr: "5.1",
    titel: "Nutze verschiedene Medien zur Kommunikation.",
    alltag: "Verschiedene Medien zur Kommunikation nutzen, indem Inhalte und Antworten in Text, Sprache, Bild, Audio, Film oder Bewegung flexibel ausgedrückt und multimedial kombiniert werden.",
    ki: [
      { tools: ["chatbot", "ludia"], text: "Mit Chatbots oder Ludia können Aufgaben so vorbereitet werden, dass unterschiedliche Ausdrucksformen möglich sind, zum Beispiel Text, Audio, Bild, Comic, Storyboard, Dialog, Präsentation oder einfache Visualisierung. Zudem können Beispiele, Satzanfänge, Strukturhilfen oder Kriterienraster erstellt werden, damit Lernende ihre Gedanken in verschiedenen medialen Formen ausdrücken können." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi oder fobizz können Texte, Bilder, Audio und Video kombiniert werden. Dadurch können Ergebnisse in unterschiedlichen medialen Formen erstellt, gesammelt und geteilt werden." },
    ],
  },
  {
    nr: "5.2",
    titel: "Verwende verschiedene Werkzeuge für Kreativität und das Erstellen, Gestalten und Verarbeiten von Informationen und Objekten.",
    alltag: "Verschiedene Werkzeuge für Kreativität, Gestaltung und Informationsverarbeitung nutzen, indem digitale Hilfsmittel, Sprach- und Schreibwerkzeuge, Concept Maps sowie mathematische Darstellungsformen flexibel bereitgestellt werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Ideen gesammelt, Texte überarbeitet, Gliederungen entwickelt, Concept Maps vorbereitet und Inhalte in andere Formate übertragen werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Materialien gestaltet, multimedial aufbereitet und mit passenden digitalen Werkzeugen weiterbearbeitet werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Informationen aus hochgeladenen Quellen strukturiert, erklärt und für die weitere Bearbeitung vorbereitet werden." },
    ],
  },
  {
    nr: "5.3",
    titel: "Ermögliche Automatisierung und Übung mit differenzierten Unterstützungsmöglichkeiten und Lernprodukten.",
    alltag: "Sicherheit, Routine und selbstständige Anwendung stärken, indem Modelle, Handlungsstrategien und differenzierte Rückmeldungen bereitgestellt sowie kognitive Unterstützungen mit zunehmender Sicherheit schrittweise abgebaut werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Beispiele, Lösungswege, abgestufte Hilfen und direktes Feedback bereitgestellt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Materialien so aufbereitet werden, dass Aufgaben in unterschiedlicher Schwierigkeit und mit verschiedenen Unterstützungen bearbeitet werden können." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können zentrale Inhalte aus Quellen wiederholt erklärt, zusammengefasst und in anderer Form dargestellt werden." },
    ],
  },
  {
    nr: "5.4",
    titel: "Achte darauf, dass die gewählten Kommunikations- und Ausdrucksformen alle Personen ansprechen.",
    alltag: "Auf mögliche Voreingenommenheiten in Kommunikations- und Ausdrucksformen achten, indem diese bewusst überprüft, vielfältige Ausdrucksformen gleichwertig dargestellt und Bevorzugungen oder Abwertungen konsequent vermieden werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Texte, Bilder oder Beispiele auf stereotype, einseitige oder ausgrenzende Darstellungen geprüft und sprachlich überarbeitet werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Inhalte in verschiedenen Ausdrucksformen sichtbar gemacht werden, sodass unterschiedliche Kommunikationsformen stärker berücksichtigt werden können." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können unterschiedliche Quellen zusammengefasst und Perspektiven vergleichbar gemacht werden, sofern diese in den hochgeladenen Materialien enthalten sind." },
    ],
  },

  // ---------- Bereich 6 ----------
  {
    nr: "6.1",
    titel: "Unterstütze das Setzen bedeutender Ziele.",
    alltag: "Bedeutsame Ziele setzen, indem anspruchsvolle Vorhaben klar formuliert, Aufwand sowie Herausforderungen realistisch eingeschätzt und Zielsetzungen durch Checklisten oder Zeitpläne verbindlich sichtbar gemacht werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Ziele präzisiert, Teilziele formuliert und Vorhaben in überschaubare Schritte gegliedert werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Aufgaben, Arbeitsaufträge und Materialien so aufbereitet werden, dass Ziele, Zwischenschritte und erwartete Ergebnisse sichtbar bleiben." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können hochgeladene Quellen zusammengefasst und auf zentrale Inhalte reduziert werden, damit wichtige Schwerpunkte für die Zielsetzung erkennbar werden." },
    ],
  },
  {
    nr: "6.2",
    titel: "Unterstütze das frühzeitige Erkennen von Herausforderungen und das Entwickeln von Bewältigungsstrategien.",
    alltag: "Das frühzeitige Erkennen von Herausforderungen und das Entwickeln von Bewältigungsstrategien unterstützen, indem mögliche Schwierigkeiten vorausschauend reflektiert und Arbeitsabläufe durch strukturierte Planungsvorlagen, Denkstrategien sowie Teilschritte geklärt werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können mögliche Schwierigkeiten vorausgedacht, Checklisten erstellt und Strategien für einzelne Arbeitsschritte vorgeschlagen werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Planungsraster, Leitfäden und strukturierende Materialien bereitgestellt werden, damit Herausforderungen früh sichtbar und bearbeitbar werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Inhalte aus hochgeladenen Quellen erklärt und verdichtet werden, sodass Unsicherheiten schneller erkannt und besser eingeordnet werden können." },
    ],
  },
  {
    nr: "6.3",
    titel: "Unterstütze die Wissensorganisation.",
    alltag: "Die Wissensorganisation unterstützen, indem grafische Organizer, Notizhilfen und Anleitungen zur Kategorisierung bereitgestellt werden, um Wissen übersichtlich zu strukturieren, zu sichern und wieder aufzugreifen.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Informationen geordnet, Begriffe erklärt, Kategorien gebildet und erste Übersichten oder Concept Maps vorbereitet werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Inhalte in strukturierter Form gesammelt, dargestellt und mit passenden digitalen Werkzeugen weiterverarbeitet werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können hochgeladene Quellen zusammengefasst, thematisch gebündelt und auf zentrale Aussagen reduziert werden." },
    ],
  },
  {
    nr: "6.4",
    titel: "Unterstütze Möglichkeiten, den eigenen Lernprozess zu überwachen und zu steuern.",
    alltag: "Möglichkeiten zur Überwachung und Steuerung des eigenen Lernprozesses unterstützen, indem Selbstbeobachtung und Reflexion angeleitet, Fortschritte sichtbar gemacht sowie formative Rückmeldungen und Reflexionshilfen gezielt für die weitere Entwicklung genutzt werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Reflexionsfragen, Rückmeldungen, einfache Selbsteinschätzungen und Kriterien für die Überprüfung von Arbeitsergebnissen erstellt werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Aufgabenformate, Rückmeldungen und digitale Lernprodukte so gestaltet werden, dass Fortschritte sichtbar und einzelne Entwicklungsschritte nachvollziehbar werden." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können Quellen erneut erklärt, zusammengefasst und mit eigenen Notizen oder Fragen verglichen werden, um den eigenen Lernstand besser einzuordnen." },
    ],
  },
  {
    nr: "6.5",
    titel: "Achte auf Praktiken der Ausgrenzung und minimiere sie.",
    alltag: "Auf Praktiken der Ausgrenzung achten, indem diese in Reflexionen gezielt benannt, gemeinschaftlich abgebaut und durch Wiedergutmachungsprozesse zur Stärkung inklusiver Beziehungen aufgelöst werden.",
    ki: [
      { tools: ["chatbot"], text: "Mit Chatbots können Formulierungen, Beispiele oder Darstellungen auf mögliche einseitige, stereotype oder ausgrenzende Inhalte geprüft und sprachlich überarbeitet werden." },
      { tools: ["schabi", "fobizz"], text: "Mit schabi und fobizz können Inhalte in verschiedenen Ausdrucksformen sichtbar gemacht werden, damit unterschiedliche Zugangsweisen und Perspektiven stärker berücksichtigt werden können." },
      { tools: ["notebooklm"], text: "Mit Gemini Notebook können unterschiedliche hochgeladene Quellen zusammengefasst und miteinander verglichen werden, sodass verschiedene Sichtweisen erkennbar werden können." },
    ],
  },
];

/*
  Situationen für Türe A ("Was beschäftigt dich?")
  ENTWURF – bitte fachlich prüfen. "leitlinien" verweist auf die Nummern oben.
*/
const SITUATIONEN = [
  { id: "auftraege", icon: "📄", bild: "bilder/situation-auftraege.png", text: "Lernende brauchen Unterstützung beim Verstehen von Texten und Arbeitsaufträgen.", leitlinien: ["1.1", "2.2", "3.3", "8.1"] },
  { id: "fachbegriffe", icon: "🔣", bild: "bilder/situation-fachbegriffe.png", text: "Lernende brauchen Unterstützung beim Verstehen von Fachbegriffen, Formeln oder Symbolen.", leitlinien: ["2.1", "2.2", "2.5"] },
  { id: "mehrsprachig", icon: "🌍", bild: "bilder/situation-mehrsprachig.png", text: "Lernende bringen vielfältige Erst- und Zweitsprachen mit.", leitlinien: ["2.3", "2.4", "1.2"] },
  { id: "motivation", icon: "🔋", bild: "bilder/situation-motivation.png", text: "Lernende zeigen aktuell wenig Interesse oder Motivation für das Lernen.", leitlinien: ["7.1", "7.2", "7.3", "9.1"] },
  { id: "heterogen", icon: "📶", bild: "bilder/situation-heterogen.png", text: "Lernende weisen stark heterogene Lernstände und Voraussetzungen auf.", leitlinien: ["8.2", "5.3", "4.1"] },
  { id: "einstieg", icon: "🚪", bild: "bilder/situation-einstieg.png", text: "Lernende starten in ein neues Thema.", leitlinien: ["3.1", "3.2", "1.2", "7.2"] },
  { id: "transfer", icon: "🔁", bild: "bilder/situation-transfer.png", text: "Lernende können Gelerntes noch nicht nachhaltig verknüpfen und abrufen.", leitlinien: ["3.4", "3.1", "5.3", "6.3"] },
  { id: "gruppen", icon: "👥", bild: "bilder/situation-gruppen.png", text: "Lernende benötigen mehr Struktur und Begleitung bei der Zusammenarbeit.", leitlinien: ["8.3", "8.4", "9.2"] },
  { id: "konflikte", icon: "🤝", bild: "bilder/situation-konflikte.png", text: "Lernende erleben Konflikte oder Ausgrenzung im sozialen Miteinander.", leitlinien: ["9.4", "9.2", "6.5", "8.4"] },
  { id: "planung", icon: "🗺️", bild: "bilder/situation-planung.png", text: "Lernende benötigen Begleitung bei der Selbstorganisation und Planung.", leitlinien: ["6.1", "6.2", "6.3", "8.1"] },
  { id: "ausdruck", icon: "🎨", bild: "bilder/situation-ausdruck.png", text: "Lernende benötigen vielfältige Wege, um ihr Wissen und Können zu zeigen.", leitlinien: ["5.1", "5.2", "7.1", "4.1"] },
  { id: "barrieren", icon: "♿", bild: "bilder/situation-barrieren.png", text: "Lernende sind auf technologisch und physisch barrierefreie Zugänge angewiesen.", leitlinien: ["4.2", "1.1", "1.2", "2.4"] },
  { id: "feedback", icon: "💡", bild: "bilder/situation-feedback.png", text: "Lernende setzen Feedback und Reflexion noch zu wenig ein, um ihr eigenes Lernen zu steuern.", leitlinien: ["8.5", "9.3", "6.4"] },
  { id: "vielfalt", icon: "🧩", bild: "bilder/situation-vielfalt.png", text: "Lernende sollen sich in vielfältigen, vorurteilsfreien Materialien repräsentiert sehen.", leitlinien: ["1.3", "2.4", "5.4", "7.4"] },
  { id: "unruhe", icon: "🌀", bild: "bilder/situation-unruhe.png", text: "Lernende reagieren auf Reize mit Unruhe, Ablenkung oder Überforderung.", leitlinien: ["7.4", "3.3", "9.2"] },
];
