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
      hello: "Bonjour.\nJe m'appelle Hugo.\nGraphiste et directeur artistique à Montpellier.",
      story: "Au départ, ce site était un portfolio.\nPuis Tchoupiz a commencé à apparaître dans les projets.\nD'abord sur quelques images.\nPuis dans les affiches.\nPuis dans les fichiers.\nDepuis, le système est devenu difficile à contrôler.",
      start: "Par où commencer :",
      about: "Tu veux comprendre ce qui se passe ? Ouvre About.",
      cv: "Tu veux voir mon parcours ? Ouvre CV.pdf.",
      contact: "Tu veux travailler avec moi ? Ouvre Contact.exe.",
      tip: "Astuce : clique sur une icône pour l'ouvrir. Utilise ← → pour parcourir les projets.",
      tipMobile: "Astuce : touche un dossier pour l'ouvrir. Tourne ton téléphone pour voir le bureau.",
      more: "Lire l'histoire",
      contactBtn: "✉ Contact"
    },
    en: {
      hello: "Hello.\nMy name is Hugo.\nGraphic designer and art director based in Montpellier, France.",
      story: "At first, this website was just a portfolio.\nThen Tchoupiz started showing up in the projects.\nFirst in a few images.\nThen in posters.\nThen in files.\nSince then, the system has become difficult to control.",
      start: "Where to start:",
      about: "Want to understand what's happening? Open About.",
      cv: "Want to see my background? Open CV.pdf.",
      contact: "Want to work together? Open Contact.exe.",
      tip: "Tip: click an icon to open it. Use ← → to browse projects.",
      tipMobile: "Tip: tap a folder to open it. Turn your phone sideways to see the desktop.",
      more: "Read the story",
      contactBtn: "✉ Contact"
    }
  },

  /* About — onglet Profil : texte de Tchoupiz (brief Copilot V1, 2026-12-10).
     Une ligne vide = un nouveau paragraphe. */
  about: {
    fr: "Bienvenue dans le Monde Tchoupiz.\n\nCertains disent que c'est le portfolio d'Hugo.\nD'autres pensent que c'est un vieux Windows abandonné.\n\nMoi, je sais juste qu'un jour, Tchoupiz est apparu.\n\nAu début, on le trouvait sur quelques t-shirts. Puis sur des affiches, dans des vidéos, des identités visuelles, des dossiers et des fichiers qui n'avaient rien demandé.\n\nDepuis, il continue d'apparaître.\n\nHugo crée. Tchoupiz s'incruste.\n\nIdentité visuelle, édition, textile, motion, web : chaque projet présent sur ce bureau porte désormais une trace de son passage.\n\nSi un dossier affiche 404, ne t'inquiète pas.\nIl est probablement encore en cours de transformation.\n\nOuvre ce que tu veux.\nFais juste attention à ce que tu emmènes avec toi en repartant.",
    en: "Welcome to Monde Tchoupiz.\n\nSome say this is Hugo's portfolio.\nOthers think it's an abandoned Windows desktop.\n\nAs for me, I only know that one day Tchoupiz appeared.\n\nAt first, it showed up on a few T-shirts. Then on posters, videos, visual identities, folders and files that had done nothing wrong.\n\nSince then, it keeps showing up.\n\nHugo creates. Tchoupiz sneaks in.\n\nVisual identity, publishing, textile, motion, web: every project on this desktop now carries traces of its presence.\n\nIf a folder shows 404, don't worry.\nIt's probably still being transformed.\n\nOpen whatever you like.\nJust be careful what follows you back out."
  },

  /* Présence de Tchoupiz : petits effets « hantés » (BROUILLONS à relire par Hugo).
     ghost : notes de ne_pas_ouvrir.txt, une différente à chaque visite. */
  haunt: {
    fr: {
      ghostName: "ne_pas_ouvrir.txt",
      ghost: [
        "Ce fichier n'était pas là.\nNous avons vérifié.",
        "Inventaire du bureau :\n- 5 dossiers\n- 1 corbeille\n- 1 visiteur\n- quelque chose d'autre",
        "Si tu lis ceci,\nil sait déjà où tu cliques.",
        "Note pour Hugo :\narrête de supprimer ce fichier.\nMerci.",
        "Dernière ouverture :\ninconnue.\nDernière fermeture :\nimpossible.",
        "Ce document s'écrit parfois tout seul.\nPas souvent.\nAssez souvent."
      ],
      exeTitle: "Tchoupiz.exe",
      exeMsg: "Tchoupiz.exe ne répond pas.\n\nC'est probablement volontaire.",
      exeBtn: "Attendre",
      tabTitle: "Tu as oublié quelque chose.",
      back: "Le bureau se souvient de toi.",
      sightLabel: "Dernière apparition signalée",
      sightNow: "à l'instant",
      sightFew: "il y a quelques minutes",
      sightRecent: "récemment",
      sightSomewhere: "quelque part sur ce bureau",
      console: "Analyse du visiteur terminée.\nRésultat : curieux.\n\nUn projet ? Ouvre Contact.exe."
    },
    en: {
      ghostName: "do_not_open.txt",
      ghost: [
        "This file wasn't here.\nWe checked.",
        "Desktop inventory:\n- 5 folders\n- 1 recycle bin\n- 1 visitor\n- something else",
        "If you're reading this,\nhe already knows where you click.",
        "Note to Hugo:\nstop deleting this file.\nThanks.",
        "Last opened:\nunknown.\nLast closed:\nimpossible.",
        "This document sometimes writes itself.\nNot often.\nOften enough."
      ],
      exeTitle: "Tchoupiz.exe",
      exeMsg: "Tchoupiz.exe is not responding.\n\nThat's probably on purpose.",
      exeBtn: "Wait",
      tabTitle: "You forgot something.",
      back: "The desktop remembers you.",
      sightLabel: "Last reported sighting",
      sightNow: "just now",
      sightFew: "a few minutes ago",
      sightRecent: "recently",
      sightSomewhere: "somewhere on this desktop",
      console: "Visitor scan complete.\nResult: curious.\n\nA project? Open Contact.exe."
    }
  },

  /* Visite guidée : Tchoupiz prend la souris (BROUILLONS à relire par Hugo) */
  tour: {
    fr: {
      button: "▶ Visite",
      label: "Visite guidée",
      hint: "Clique ou touche pour reprendre la main.",
      start: "Tchoupiz prend le contrôle. Droits révoqués.",
      readme: "LISEZ-MOI.txt. Les dernières volontés du créateur.",
      folder: "Projets enterrés. Certains respirent encore.",
      folder404: "Ici repose un projet mort-né.",
      project: "Un projet ressuscité. Contre son gré.",
      drag: "Déplace les fenêtres. Pas tes problèmes.",
      about: "About : autopsie d'un ego surdimensionné.",
      contam: "Noms modifiés. Aucun survivant.",
      exe: "Tchoupiz.exe ne répond pas. Acharnement inutile.",
      ghost: "Fichier interdit. Sélection naturelle.",
      contact: "Un projet ? Contact.exe. Avant l'exorcisme.",
      end: "Il te rend la souris. Mes condoléances.",
      jeff: "Jeff te regarde. Il connaît ton historique.",
      rage: "Continue de cliquer. Achève-le.",
      vhs: "Double-clic sur le fond. Exhume une VHS.",
      bin: "La corbeille garde les cadavres.",
      ctx: "Clic droit. L'illusion du libre arbitre.",
      start2: "Démarrer. Comme si ça valait le coup.",
      idle: "Tu l'as laissé seul. Grave erreur.",
      rotate: "Tourne ton téléphone. Ce site déteste le portrait."
    },
    en: {
      button: "▶ Tour",
      label: "Guided tour",
      hint: "Click or tap to take back control.",
      start: "Tchoupiz takes control. Permissions revoked.",
      readme: "README.txt. The creator's last will.",
      folder: "Buried projects. Some are still breathing.",
      folder404: "Here lies a stillborn project.",
      project: "A project brought back to life. Against its will.",
      drag: "Move the windows. Not your problems.",
      about: "About: autopsy of an oversized ego.",
      contam: "Names altered. No survivors.",
      exe: "Tchoupiz.exe is not responding. Further treatment is futile.",
      ghost: "Forbidden file. Natural selection.",
      contact: "A project? Contact.exe. Before the exorcism.",
      end: "He gives you back the mouse. My condolences.",
      jeff: "Jeff is watching you. He knows your history.",
      rage: "Keep clicking. Finish it off.",
      vhs: "Double-click the background. Dig up a VHS.",
      bin: "The recycle bin keeps the bodies.",
      ctx: "Right-click. The illusion of free will.",
      start2: "Start. As if it were worth it.",
      idle: "You left it alone. Big mistake.",
      rotate: "Turn your phone. This site hates portrait."
    }
  },

  /* Contact.exe */
  contact: {
    fr: {
      status: "Disponible pour missions.",
      servicesTitle: "Ce que je fais",
      services: ["Direction artistique", "Identité visuelle & charte", "Print & édition", "Textile & upcycling", "Motion design & vidéo", "Communication digitale", "Animation de formations"],
      forWhoTitle: "Pour qui",
      forWho: "Lieux culturels, festivals, labels, artistes, associations, marques et entreprises.",
      howTitle: "Comment ça se passe",
      how: "Tu arrives avec une idée.\nJe l'aide à prendre forme.\n\nIdentité visuelle, affiche, campagne, vêtement, site ou objet imprévu : chaque projet trouve son propre langage.\n\nÀ ce jour, aucun cas grave d'apparition de Tchoupiz n'a été signalé.",
      mail: "Écrire un mail",
      cv: "Voir le CV"
    },
    en: {
      status: "Available for freelance work.",
      servicesTitle: "What I do",
      services: ["Art direction", "Visual identity & brand guidelines", "Print & publishing", "Textile & upcycling", "Motion design & video", "Digital communication", "Workshop facilitation"],
      forWhoTitle: "Who I work with",
      forWho: "Cultural venues, festivals, record labels, artists, non-profits, brands and companies.",
      howTitle: "How it works",
      how: "You bring an idea.\nI help it take shape.\n\nVisual identity, poster, campaign, garment, website or unexpected object: every project finds its own language.\n\nTo date, no serious Tchoupiz sightings have been reported.",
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
