/* ═══════════════════════════════════════════════════════════════════════
   CONTENU ÉDITABLE — Le Monde Tchoupiz
   Tout ce qui est texte « à toi » vit ici : tu peux modifier ce fichier
   sans toucher au code (app.js). Chaque texte existe en français (fr)
   et en anglais (en).
   ═══════════════════════════════════════════════════════════════════════ */
window.TZ = {

  /* Projets mis en avant dans LISEZ-MOI.txt (identifiants de PROJECTS dans app.js) */
  featured: [],

  /* LISEZ-MOI.txt — s'ouvre tout seul à la première visite (ordinateur) */
  readme: {
    fr: {
      hello: "Bonjour, moi c'est Hugo — Tchoupizébré.",
      intro: "Graphiste et directeur artistique freelance à Montpellier.\nAffiche, identité visuelle, DA musicale, upcycling, motion.",
      start: "Par où commencer :",
      contact: "Un projet, une collab ? Ouvre Contact.exe",
      tip: "Astuce : un clic sur une icône pour ouvrir, ← → pour feuilleter un projet."
    },
    en: {
      hello: "Hi, I'm Hugo — Tchoupizébré.",
      intro: "Freelance graphic designer and art director based in Montpellier, France.\nPosters, visual identity, music art direction, upcycling, motion.",
      start: "Where to start:",
      contact: "A project, a collab? Open Contact.exe",
      tip: "Tip: click an icon to open it, use ← → to browse a project."
    }
  },

  /* Contact.exe */
  contact: {
    fr: {
      status: "Disponible pour missions",
      servicesTitle: "Ce que je fais",
      services: ["Direction artistique", "Identité visuelle", "Affiche & print", "Covers musicales", "Mode & upcycling", "Motion design", "Web"],
      forWhoTitle: "Pour qui",
      forWho: "Lieux culturels, festivals, labels, artistes, associations, marques et entreprises.",
      howTitle: "Comment ça se passe",
      how: "Tu m'écris avec ton idée, même floue. On en parle, je te fais une proposition. Je choisis mes projets : je m'investis dans ce qui a du fond.",
      mail: "Écrire un mail",
      cv: "Voir le CV"
    },
    en: {
      status: "Available for freelance work",
      servicesTitle: "What I do",
      services: ["Art direction", "Visual identity", "Posters & print", "Music covers", "Fashion & upcycling", "Motion design", "Web"],
      forWhoTitle: "Who I work with",
      forWho: "Cultural venues, festivals, record labels, artists, non-profits, brands and companies.",
      howTitle: "How it works",
      how: "Write to me with your idea, even a rough one. We talk it through, then I send you a proposal. I pick my projects: I commit to work that means something.",
      mail: "Send an email",
      cv: "View my CV"
    },
    email: { user: "tchoupi.zebre", domain: "gmail.com" },
    instagram: "https://instagram.com/tchoupi_zebre",
    linkedin: "https://www.linkedin.com/in/hugogaltierdauriac"
  },

  /* CV.pdf — fichiers dans assets/cv/ (version française et anglaise).
     Mettre null pour revenir au bouton « Demander le CV » par mail. */
  cv: { fr: "assets/cv/cv-hugo-galtier-dauriac.pdf", en: "assets/cv/cv-hugo-galtier-dauriac-en.pdf" },

  /* Corbeille = archive des anciens projets préférés.
     Mets ici les identifiants (voir PROJECTS dans app.js) des projets à sortir de leurs dossiers :
     ils n'apparaissent plus dans Print, DA, Motion… mais dans la Corbeille, toujours ouvrables.
     Exemple : archive: ['pw-flower-power', 'pw-ugly-knitp'], */
  archive: [],

  /* Corbeille — croquis, pistes rejetées, brouillons.
     Exemple : { src: 'assets/corbeille/shipment-piste-1.jpg', fr: 'Shipment — piste abandonnée', en: 'Shipment — rejected draft' } */
  bin: [],

  /* Études de cas — affichées dans la fiche projet (et sur mobile).
     Clé = identifiant du projet. Champs vides = non affichés. */
  cases: {
    'pw-shipment':   { fr: { brief: '', role: '', process: '', result: '' }, en: { brief: '', role: '', process: '', result: '' } },
    'pw-fabre':      { fr: { brief: '', role: '', process: '', result: '' }, en: { brief: '', role: '', process: '', result: '' } },
    'pw-five':       { fr: { brief: '', role: '', process: '', result: '' }, en: { brief: '', role: '', process: '', result: '' } },
    'pw-paradigmes': { fr: { brief: '', role: '', process: '', result: '' }, en: { brief: '', role: '', process: '', result: '' } }
  }
};
