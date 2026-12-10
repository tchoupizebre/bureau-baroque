/* ═══════════════════════════════════════════════════════════════════════
   CONTENU ÉDITABLE — Le Monde Tchoupiz
   Tout ce qui est texte « à toi » vit ici : tu peux modifier ce fichier
   sans toucher au code (app.js). Chaque texte existe en français (fr)
   et en anglais (en).
   ═══════════════════════════════════════════════════════════════════════ */
window.TZ = {

  /* Projets mis en avant dans LISEZ-MOI.txt (identifiants de PROJECTS dans app.js) */
  featured: [],

  /* LISEZ-MOI.txt — s'ouvre tout seul à la première visite (ordinateur).
     Rôle : accueillir et orienter. Le reste vit ailleurs :
     About = Tchoupiz raconte le site, Contact = l'offre, CV = le parcours. */
  readme: {
    fr: {
      hello: "Bonjour, moi c'est Hugo — Tchoupizébré.",
      intro: "Graphiste et directeur artistique à Montpellier.",
      start: "Par où commencer :",
      about: "C'est quoi ce bureau ? Ouvre About",
      cv: "Mon parcours ? Ouvre CV.pdf",
      contact: "Un projet, une collab ? Ouvre Contact.exe",
      tip: "Astuce : un clic sur une icône pour ouvrir, ← → pour feuilleter un projet."
    },
    en: {
      hello: "Hi, I'm Hugo — Tchoupizébré.",
      intro: "Graphic designer and art director based in Montpellier, France.",
      start: "Where to start:",
      about: "What is this desktop? Open About",
      cv: "My background? Open CV.pdf",
      contact: "A project, a collab? Open Contact.exe",
      tip: "Tip: click an icon to open it, use ← → to browse a project."
    }
  },

  /* About — onglet Profil : Tchoupiz explique le site, à sa façon.
     BROUILLON à réécrire par Hugo. Une ligne vide = un nouveau paragraphe. */
  about: {
    fr: "Bienvenue dans le Monde Tchoupiz. Moi, c'est Tchoupiz : le clown qui garde le bureau.\n\nIci, c'est un vieux Windows repeint à la feuille d'or. Chaque dossier range une partie du travail d'Hugo : print, upcycling, direction artistique, motion, web. Hugo crée, moi je range. Mal.\n\nUn dossier affiche 404 ? Il se remplit encore. Les projets qu'on ne montre plus dorment dans la Corbeille : rien ne se jette vraiment ici.\n\nOuvre, déplace, fouille. Et si tu laisses traîner la souris, le bureau vit sa vie.",
    en: "Welcome to the Monde Tchoupiz. I'm Tchoupiz: the clown who keeps this desktop.\n\nThis is an old Windows, re-gilded in gold leaf. Each folder holds part of Hugo's work: print, upcycling, art direction, motion, web. Hugo makes things, I tidy up. Badly.\n\nA folder shows 404? It's still filling up. The projects no longer on show sleep in the Recycle Bin: nothing really gets thrown away here.\n\nOpen, drag, dig around. And if you leave the mouse alone, the desktop lives its own life."
  },

  /* Contact.exe */
  contact: {
    fr: {
      status: "Disponible pour missions",
      servicesTitle: "Ce que je fais",
      services: ["Direction artistique", "Identité visuelle & charte", "Print & édition", "Textile & upcycling", "Motion design & vidéo", "Communication digitale", "Animation de formations"],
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
      services: ["Art direction", "Visual identity & brand guidelines", "Print & publishing", "Textile & upcycling", "Motion design & video", "Digital communication", "Workshop facilitation"],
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
