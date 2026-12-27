/* =====================================================================
   TOUT LE CONTENU DU SITE EST ICI (le site est en anglais).
   Modifie ce fichier, enregistre, puis recharge la page.
   - Images : dossier images/ · vidéos : videos/ · sons : sons/ · autres : fichiers/
   - Tout est facultatif : un champ vide "" ou une liste vide [] masque l'élément.
   - Le mode d'emploi et des modèles à copier sont dans LISEZ-MOI.md.
   ===================================================================== */
window.PORTFOLIO = {

  identite: {
    pseudo: "SVET",
    logo: "images/logo-svet-blanc.png",    // version violette : "images/logo-svet.png"
    surTitre: "Portfolio",
    titre: "SVET",
    prefixeMots: "I do",
    mots: ["3D modeling", "building", "scripting", "VFX", "animation", "cinematics"],
    intro: "Creatures, places, vehicles, effects and sounds: a selection of my work across many projects. Horror is a theme I love.",
    imageFond: "images/fond.webp",         // fond de tout le site
    disponible: true,
    texteDisponible: "Commissions open",
    texteIndisponible: "Commissions closed"
  },

  /* Ajoute autant de contacts que tu veux.
       valeur : texte à copier (pseudo Discord...)
       lien   : adresse à ouvrir ("https://..." ou "mailto:adresse")
     Un contact nommé "Discord" reçoit le logo Discord. */
  contacts: [
    { nom: "Discord", valeur: "xysn", lien: "" }
  ],

  /* Grands chiffres de l'accueil, ex. { valeur: "20+", label: "projects" } */
  chiffres: [],

  titreTravaux: "My work",
  texteTravaux: "Pick a category.",

  /* LES RUBRIQUES : une case chacune dans « My work ». Leur contenu ne s'affiche
     que lorsqu'on clique sur la case. Déplace, supprime ou ajoute des blocs { ... }.
     Chaque rubrique est séparée en "categories" (des boutons : Creatures, Vehicles...).
     Une catégorie peut contenir, au choix :
       travaux   : images (qui peuvent aussi ouvrir une vidéo ou un lien)
       galeries  : plusieurs groupes de travaux avec un sous-titre
       videos    : fichiers .mp4 ou liens YouTube
       audios    : musiques et sons
       fiches    : cartes de texte (avec image ou lien si tu veux)
       selecteur : images rangées par onglets (variantes d'un même travail)
     Une rubrique ou catégorie vide affiche « Coming soon ». masquee: true la cache. */
  rubriques: [
  {
    nom: "3D Models",
    id: "models",
    texte: "Creatures, vehicles and items.",
    image: "images/cover-models.webp",
    categories: [
      { nom: "Creatures",
        galeries: [
          { titre: "Ear Stalker", travaux: [
            { titre: "Ear Stalker", image: "images/r-earstalker-1.webp", outils: "Blender" },
            { titre: "Ear Stalker · back", image: "images/r-earstalker-2.webp", outils: "Blender" },
            { titre: "Ear Stalker · close-up", image: "images/r-earstalker-3.webp", outils: "Blender" }
          ] },
          { titre: "Spine Crawler", travaux: [
            { titre: "Spine Crawler", image: "images/r-spinecrawler-1.webp", outils: "Blender" },
            { titre: "Spine Crawler · back", image: "images/r-spinecrawler-2.webp", outils: "Blender" },
            { titre: "Spine Crawler · close-up", image: "images/r-spinecrawler-3.webp", outils: "Blender" }
          ] },
          { titre: "The Silent One", travaux: [
            { titre: "The Silent One", image: "images/r-silencieux-1.webp", outils: "Blender" },
            { titre: "The Silent One · hunting", image: "images/r-silencieux-2.webp", outils: "Blender" },
            { titre: "The Silent One · close-up", image: "images/r-silencieux-3.webp", outils: "Blender" }
          ] },
          { titre: "The Smiling Man", travaux: [
            { titre: "The Smiling Man", image: "images/r-smileman-1.webp", outils: "Blender" },
            { titre: "The Smiling Man · side", image: "images/r-smileman-2.webp", outils: "Blender" },
            { titre: "The Smiling Man · close-up", image: "images/r-smileman-3.webp", outils: "Blender" }
          ] },
          { titre: "Creature 00-7", travaux: [
            { titre: "Creature 00-7", image: "images/r-s007-1.webp", outils: "Blender" },
            { titre: "Creature 00-7 · side", image: "images/r-s007-2.webp", outils: "Blender" },
            { titre: "Creature 00-7 · close-up", image: "images/r-s007-3.webp", outils: "Blender" }
          ] },
          { titre: "Winged Hollow", travaux: [
            { titre: "Winged Hollow", image: "images/r-hollow-1.webp", outils: "Blender" },
            { titre: "Winged Hollow · side", image: "images/r-hollow-2.webp", outils: "Blender" },
            { titre: "Winged Hollow · close-up", image: "images/r-hollow-3.webp", outils: "Blender" }
          ] },
          { titre: "Squawk 7500", travaux: [
            { titre: "Squawk 7500", image: "images/r-squawk-1.webp", outils: "Blender" },
            { titre: "Squawk 7500 · side", image: "images/r-squawk-2.webp", outils: "Blender" },
            { titre: "Squawk 7500 · close-up", image: "images/r-squawk-3.webp", outils: "Blender" }
          ] },
          { titre: "The eye", travaux: [
            { titre: "The eye", image: "images/oeil-backrooms.webp", outils: "Blender" },
            { titre: "The eye · side", image: "images/oeil-trois-quarts.webp", outils: "Blender" }
          ] }
        ]
      },
      { nom: "Vehicles",
        selecteur: { titre: "Aircraft liveries", ouvert: 1, elements: [
          { nom: "Origin", couleur: "#d5dbe4", texte: "The original paint, with a crescent moon on the tail.", images: ["images/livree-origin-1.webp", "images/livree-origin-2.webp", "images/livree-origin-3.webp"] },
          { nom: "Black Prestige", couleur: "#e6b84a", texte: "Black and gold.", images: ["images/livree-prestige-1.webp", "images/livree-prestige-2.webp", "images/livree-prestige-3.webp"] },
          { nom: "Warbird", couleur: "#d9695c", texte: "Shark mouth and armament.", images: ["images/livree-warbird-1.webp", "images/livree-warbird-2.webp", "images/livree-warbird-3.webp"] },
          { nom: "Frostbite", couleur: "#9fd8ff", texte: "Trapped in ice, with 3D icicles.", images: ["images/livree-frostbite-1.webp", "images/livree-frostbite-2.webp", "images/livree-frostbite-3.webp"] },
          { nom: "Neon Grid", couleur: "#ef6fe0", texte: "A colour wave running along the whole aircraft.", video: "videos/skin-neon.mp4", affiche: "images/video-skin-neon.webp", images: [] },
          { nom: "Hellfire", couleur: "#ff8a3d", texte: "Burning, with a trail of flames.", video: "videos/skin-flammes.mp4", affiche: "images/video-skin-flammes.webp", images: [] },
          { nom: "Infected", couleur: "#93f070", texte: "Organic arms that crawl, reach and grab.", video: "videos/skin-infecte.mp4", affiche: "images/video-skin-infecte.webp", images: [] },
          { nom: "Boneyard", couleur: "#bfeccb", texte: "Horned skull, ribs and a green glow.", images: ["images/livree-boneyard-1.webp", "images/livree-boneyard-2.webp", "images/livree-boneyard-3.webp"] }
        ] },
        galeries: [
          { titre: "Airliner", travaux: [
            { titre: "Airliner", image: "images/r-plane-1.webp", outils: "Blender" },
            { titre: "Airliner · rear", image: "images/r-plane-2.webp", outils: "Blender" },
            { titre: "Airliner · profile", image: "images/r-plane-3.webp", outils: "Blender" },
            { titre: "Airliner · from above", image: "images/r-plane-4.webp", outils: "Blender" }
          ] },
          { titre: "Helicopters and drones", travaux: [
            { titre: "Police helicopter", image: "images/r-heli-1.webp", outils: "Blender" },
            { titre: "Police helicopter · rear", image: "images/r-heli-2.webp", outils: "Blender" },
            { titre: "Police helicopter · profile", image: "images/r-heli-3.webp", outils: "Blender" },
            { titre: "News helicopter", image: "images/r-helinews-1.webp", outils: "Blender" },
            { titre: "News helicopter · rear", image: "images/r-helinews-2.webp", outils: "Blender" },
            { titre: "Drones", image: "images/drones.webp", outils: "Blender" }
          ] },
          { titre: "Ground vehicles", travaux: [
            { titre: "Passenger stairs", image: "images/r-airstairs-1.webp", outils: "Blender" },
            { titre: "Passenger stairs · side", image: "images/r-airstairs-2.webp", outils: "Blender" },
            { titre: "Fuel truck", image: "images/r-fueltruck-1.webp", outils: "Blender" },
            { titre: "Fuel truck · rear", image: "images/r-fueltruck-2.webp", outils: "Blender" },
            { titre: "Baggage tractor", image: "images/r-tractor-1.webp", outils: "Blender" },
            { titre: "Baggage tractor · rear", image: "images/r-tractor-2.webp", outils: "Blender" },
            { titre: "Ground power unit", image: "images/r-gpu-1.webp", outils: "Blender" },
            { titre: "Baggage cart", image: "images/r-cart-1.webp", outils: "Blender" }
          ] }
        ]
      },
      { nom: "Items",
        galeries: [
          { titre: "Lights", travaux: [
            { titre: "Flashlight", image: "images/r-torche-1.webp", outils: "Blender" },
            { titre: "Golden flashlight", image: "images/r-torche-or-1.webp", outils: "Blender" },
            { titre: "Signal lamp and storm lantern", image: "images/r-lanternes-1.webp", outils: "Blender" },
            { titre: "Moth lantern", image: "images/r-papillon-1.webp", outils: "Blender" }
          ] },
          { titre: "Collectibles", travaux: [
            { titre: "Bandaged doll", image: "images/r-poupee-1.webp", outils: "Blender" },
            { titre: "Wind-up golden duck", image: "images/r-canard-1.webp", outils: "Blender" },
            { titre: "Ward keys", image: "images/r-cles-1.webp", outils: "Blender" },
            { titre: "Patient wristband", image: "images/r-bracelet-1.webp", outils: "Blender" },
            { titre: "Gold vein stone", image: "images/r-pierre-or-1.webp", outils: "Blender" },
            { titre: "Leather boots", image: "images/r-bottes-1.webp", outils: "Blender" }
          ] },
          { titre: "Abandoned hospital", travaux: [
            { titre: "Hospital beds", image: "images/r-lits-1.webp", outils: "Blender" },
            { titre: "Safe", image: "images/r-coffre-1.webp", outils: "Blender" }
          ] },
          { titre: "Abandoned factory", travaux: [
            { titre: "Boiler and gear machine", image: "images/r-usine-1.webp", outils: "Blender" },
            { titre: "Gear machine", image: "images/r-machine-1.webp", outils: "Blender" },
            { titre: "Switchgear cabinet", image: "images/r-armoire-1.webp", outils: "Blender" }
          ] },
          { titre: "Doors", travaux: [
            { titre: "Emergency exit", image: "images/r-sortie-1.webp", outils: "Blender" },
            { titre: "Aircraft doors", image: "images/r-doors-1.webp", outils: "Blender" },
            { titre: "Armoured door", image: "images/r-armordoor-1.webp", outils: "Blender" },
            { titre: "Armoured door · back", image: "images/r-armordoor-2.webp", outils: "Blender" },
            { titre: "Cabin door", image: "images/porte-cabine.webp", outils: "Blender" },
            { titre: "Cockpit door", image: "images/porte-cockpit.webp", outils: "Blender" }
          ] },
          { titre: "Equipment", travaux: [
            { titre: "Fire extinguisher", image: "images/r-extinguisher-1.webp", outils: "Blender" },
            { titre: "Cockpit controls", image: "images/cockpit-kit.webp", outils: "Blender" },
            { titre: "Cockpit controls · detail", image: "images/cockpit-kit-2.webp", outils: "Blender" }
          ] }
        ]
      }
    ]
  },
  {
    nom: "Builds",
    id: "builds",
    texte: "Interiors, buildings and environments.",
    image: "images/cover-builds.webp",
    categories: [
      { nom: "Aircraft interiors",
        selecteur: { titre: "", ouvert: 1, elements: [
          { nom: "Origin", couleur: "#d5dbe4", texte: "Night blue cabin and a classic cockpit.", images: ["images/interieur-origin-cabine.webp", "images/interieur-origin-fond.webp", "images/interieur-origin-siege-pres.webp", "images/interieur-origin-sieges.webp", "images/interieur-origin-plafond.webp", "images/interieur-origin-cockpit.webp"] },
          { nom: "Black Prestige", couleur: "#e6b84a", texte: "A palace-style cabin in black, gold and red.", images: ["images/interieur-prestige-cabine.webp", "images/interieur-prestige-fond.webp", "images/interieur-prestige-siege-pres.webp", "images/interieur-prestige-sieges.webp", "images/interieur-prestige-plafond.webp", "images/interieur-prestige-cockpit.webp"] },
          { nom: "Warbird", couleur: "#d9695c", texte: "Military cabin: camouflage, stars and hazard stripes.", images: ["images/interieur-warbird-cabine.webp", "images/interieur-warbird-fond.webp", "images/interieur-warbird-siege-pres.webp", "images/interieur-warbird-sieges.webp", "images/interieur-warbird-plafond.webp", "images/interieur-warbird-cockpit.webp"] },
          { nom: "Frostbite", couleur: "#9fd8ff", texte: "A frozen cabin, from the floor to the seats.", images: ["images/interieur-frostbite-cabine.webp", "images/interieur-frostbite-fond.webp", "images/interieur-frostbite-siege-pres.webp", "images/interieur-frostbite-sieges.webp", "images/interieur-frostbite-plafond.webp", "images/interieur-frostbite-cockpit.webp"] },
          { nom: "Neon Grid", couleur: "#ef6fe0", texte: "Neon lines on seats, floor and ceiling.", images: ["images/interieur-neon-cabine.webp", "images/interieur-neon-fond.webp", "images/interieur-neon-siege-pres.webp", "images/interieur-neon-sieges.webp", "images/interieur-neon-plafond.webp", "images/interieur-neon-cockpit.webp"] },
          { nom: "Hellfire", couleur: "#ff8a3d", texte: "Cracked lava floor and burning seats.", images: ["images/interieur-hellfire-cabine.webp", "images/interieur-hellfire-fond.webp", "images/interieur-hellfire-siege-pres.webp", "images/interieur-hellfire-sieges.webp", "images/interieur-hellfire-plafond.webp", "images/interieur-hellfire-cockpit.webp"] },
          { nom: "Infected", couleur: "#93f070", texte: "A cabin overrun by an infection.", images: ["images/interieur-infected-cabine.webp", "images/interieur-infected-fond.webp", "images/interieur-infected-siege-pres.webp", "images/interieur-infected-sieges.webp", "images/interieur-infected-plafond.webp", "images/interieur-infected-cockpit.webp"] },
          { nom: "Boneyard", couleur: "#bfeccb", texte: "Rib seats, skulls and green light.", images: ["images/interieur-boneyard-cabine.webp", "images/interieur-boneyard-fond.webp", "images/interieur-boneyard-siege-pres.webp", "images/interieur-boneyard-sieges.webp", "images/interieur-boneyard-plafond.webp", "images/interieur-boneyard-cockpit.webp"] }
        ] }
      },
      { nom: "Airport",
        travaux: [
          { titre: "Airport in the storm", image: "images/lobby-orage.webp", outils: "Roblox Studio" },
          { titre: "The main hall", image: "images/lobby-hall.webp", outils: "Roblox Studio" },
          { titre: "Symmetry", image: "images/lobby-symetrie.webp", outils: "Roblox Studio" },
          { titre: "Waiting area", image: "images/lobby-sieges.webp", outils: "Roblox Studio" },
          { titre: "Night cabin", image: "images/cabine-nuit.webp", outils: "Blender · Roblox Studio" }
        ]
      },
      { nom: "Landmarks",
        travaux: [
          { titre: "Cathedral", image: "images/r-kilo-1.webp", outils: "Blender" },
          { titre: "Cathedral · back", image: "images/r-kilo-2.webp", outils: "Blender" },
          { titre: "Ferris wheel", image: "images/r-delta-1.webp", outils: "Blender" },
          { titre: "Ferris wheel · from above", image: "images/r-delta-2.webp", outils: "Blender" },
          { titre: "Stadium", image: "images/r-romeo-1.webp", outils: "Blender" },
          { titre: "Stadium · from above", image: "images/r-romeo-2.webp", outils: "Blender" }
        ]
      },
      { nom: "Worlds",
        travaux: [
          { titre: "City at night", image: "images/ville-ensemble.webp", outils: "Blender" },
          { titre: "Towers", image: "images/ville-nuit.webp", outils: "Blender" },
          { titre: "More towers", image: "images/ville-tours.webp", outils: "Blender" },
          { titre: "Street", image: "images/ville-rue.webp", outils: "Blender" },
          { titre: "Island village", image: "images/ile-village.webp", outils: "Blender" },
          { titre: "Forest", image: "images/monde-foret.webp", outils: "Blender" },
          { titre: "Snow", image: "images/monde-neige.webp", outils: "Blender" },
          { titre: "Open sea", image: "images/monde-mer.webp", outils: "Blender" }
        ]
      }
    ]
  },
  {
    nom: "Scripting",
    id: "scripting",
    texte: "Systems, tools and gameplay logic.",
    image: "images/cover-scripting.webp",
    categories: [
      { nom: "Gameplay",
        fiches: [
          { titre: "Gameplay pacing", texte: "Autopilot, timed manual sequences and scheduled events." },
          { titre: "Scripted events", texte: "Triggered scenes and tasks for players." },
          { titre: "Progression", texte: "Logbook, badges and streaks." }
        ]
      },
      { nom: "Cinematic and audio",
        fiches: [
          { titre: "Real-time cinematics", texte: "Camera sequences played live inside the game." },
          { titre: "Audio systems", texte: "Custom synthesized sounds and voice lines synced with subtitles." }
        ]
      },
      { nom: "Shop",
        fiches: [
          { titre: "Shop and purchases", texte: "Item previews, developer products and server-side receipts." }
        ]
      }
    ]
  },
  {
    nom: "VFX",
    id: "vfx",
    texte: "Effects in motion.",
    image: "images/cover-vfx.webp",
    categories: [
      { nom: "Weather",
        videos: [
          { titre: "Storm column", texte: "Smoke, lightning, embers and thunder.", fichier: "videos/vfx-storm.mp4", affiche: "images/video-vfx-storm.webp" }
        ]
      },
      { nom: "Portals",
        videos: [
          { titre: "Portal", texte: "Rotating vortex layers and particles.", fichier: "videos/vfx-portal.mp4", affiche: "images/video-vfx-portal.webp", boucle: true }
        ]
      },
      { nom: "Fire",
        videos: [
          { titre: "Fire and spirit fire", texte: "Flipbook flames and sparks.", fichier: "videos/vfx-fire.mp4", affiche: "images/video-vfx-fire.webp", boucle: true }
        ]
      },
      { nom: "Logo",
        videos: [
          { titre: "SVET intro", texte: "Logo animation with synthesized sound.", fichier: "videos/intro-svet.mp4", affiche: "images/video-intro-svet.webp" }
        ]
      }
    ]
  },
  {
    nom: "Animation",
    id: "animation",
    texte: "Animated aircraft skins in action.",
    image: "images/cover-animation.webp",
    categories: [
      { nom: "Animated skins",
        videos: [
          { titre: "Infected \u00b7 organic arms", texte: "Thirteen segmented arms crawl, reach and grab.", fichier: "videos/skin-infecte.mp4", affiche: "images/video-skin-infecte.webp", boucle: true },
          { titre: "Neon Grid", texte: "A colour wave runs from the nose to the tail.", fichier: "videos/skin-neon.mp4", affiche: "images/video-skin-neon.webp", boucle: true },
          { titre: "Hellfire", texte: "Fire and trailing flames on the fuselage and wings.", fichier: "videos/skin-flammes.mp4", affiche: "images/video-skin-flammes.webp", boucle: true }
        ]
      }
    ]
  },
  {
    nom: "Thumbnails",
    id: "thumbnails",
    texte: "Thumbnails and icons.",
    image: "images/cover-thumbnails.webp",
    categories: [
      { nom: "Thumbnails",
        galeries: [
          { titre: "NOISELESS", travaux: [
            { titre: "The flooded tunnel", image: "images/noiseless-tunnel.webp", outils: "Blender" },
            { titre: "The exit", image: "images/noiseless-fuite.webp", outils: "Blender" },
            { titre: "Hiding in the locker", image: "images/noiseless-cachette.webp", outils: "Blender" },
            { titre: "Under the water", image: "images/noiseless-sous-l-eau.webp", outils: "Blender" },
            { titre: "The throw", image: "images/noiseless-pierre.webp", outils: "Blender" },
            { titre: "Behind the door", image: "images/noiseless-oeil-porte.webp", outils: "Blender" },
            { titre: "The ceiling", image: "images/noiseless-couloir.webp", outils: "Blender" },
            { titre: "One of them is alive", image: "images/noiseless-micros.webp", outils: "Blender" },
            { titre: "They can hear your mic", image: "images/noiseless-voix.webp", outils: "Blender" },
            { titre: "The raft", image: "images/noiseless-radeau.webp", outils: "Blender" },
            { titre: "The abyss", image: "images/noiseless-abime.webp", outils: "Blender" },
            { titre: "The sheet", image: "images/noiseless-drap.webp", outils: "Blender" },
            { titre: "The fan", image: "images/noiseless-ventilateur.webp", outils: "Blender" },
            { titre: "The hand", image: "images/noiseless-porte.webp", outils: "Blender" }
          ] },
          { titre: "KEEP FLYING", travaux: [
            { titre: "The chase", image: "images/affiche-poursuite.webp", outils: "Blender" },
            { titre: "The chase · no title", image: "images/affiche-poursuite-nu.webp", outils: "Blender" },
            { titre: "The cabin", image: "images/affiche-cabine.webp", outils: "Blender" },
            { titre: "The cabin · no title", image: "images/affiche-cabine-nu.webp", outils: "Blender" },
            { titre: "The cockpit", image: "images/affiche-cockpit.webp", outils: "Blender" },
            { titre: "The cockpit · no title", image: "images/affiche-cockpit-nu.webp", outils: "Blender" }
          ] }
        ]
      },
      { nom: "Icons",
        galeries: [
          { titre: "NOISELESS", travaux: [
            { titre: "The silhouette", image: "images/noiseless-icone-silhouette.webp", outils: "Blender" },
            { titre: "Behind you", image: "images/noiseless-icone-oreilles.webp", outils: "Blender" },
            { titre: "The locker", image: "images/noiseless-icone-casier.webp", outils: "Blender" },
            { titre: "Your mic is on", image: "images/noiseless-icone-micro.webp", outils: "Blender" },
            { titre: "The giant eye", image: "images/noiseless-icone-oeil-geant.webp", outils: "Blender" },
            { titre: "The ember hand", image: "images/noiseless-icone-main.webp", outils: "Blender" },
            { titre: "Red corridor", image: "images/noiseless-icone-plafond.webp", outils: "Blender" },
            { titre: "The shadow", image: "images/noiseless-icone-ombre.webp", outils: "Blender" },
            { titre: "Not a sound", image: "images/noiseless-icone-terreur.webp", outils: "Blender" },
            { titre: "The well", image: "images/noiseless-icone-bras.webp", outils: "Blender" }
          ] },
          { titre: "KEEP FLYING", travaux: [
            { titre: "Game icon", image: "images/icone-jeu.webp", outils: "Blender" },
            { titre: "Game icon · no title", image: "images/icone-jeu-nu.webp", outils: "Blender" }
          ] }
        ]
      }
    ]
  }
  ],

  /* Bande d'images qui défile sur l'accueil. [] pour la retirer. */
  defile: [
    "images/noiseless-tunnel.webp", "images/r-spinecrawler-1.webp", "images/noiseless-fuite.webp", "images/r-torche-or-1.webp",
    "images/affiche-cabine.webp", "images/r-hollow-3.webp", "images/interieur-prestige-cabine.webp",
    "images/r-fueltruck-1.webp", "images/r-s007-3.webp", "images/lobby-orage.webp",
    "images/noiseless-sous-l-eau.webp", "images/r-earstalker-3.webp", "images/noiseless-couloir.webp", "images/r-lanternes-1.webp",
    "images/r-squawk-3.webp", "images/interieur-boneyard-cabine.webp", "images/r-delta-1.webp",
    "images/r-heli-2.webp"
  ],

  /* Projets mis en avant : autant que tu veux, ou elements: [] pour cacher la section. */
  projets: {
    titre: "Projects",
    nomMenu: "Projects",
    elements: [
      {
        nom: "NOISELESS",
        type: "Roblox game · Horror · In development",
        texte: "A horror game where the monsters hunt by sound, and they can hear your microphone. Stay quiet, hide and find the way out.",
        points: ["Three original creatures", "Three chapters, including a factory and a hospital", "Monsters that react to noise and voice", "Props, thumbnails and icons made in Blender"],
        image: "images/noiseless-tunnel.webp",
        icone: "images/noiseless-icone-silhouette.webp"
      },
      {
        nom: "KEEP FLYING",
        type: "Roblox game · Horror · Flight",
        texte: "A night flight gone wrong: pilot an airliner across several worlds while something follows it. I made it on my own, and it is my first complete project.",
        points: ["Solo project, my first complete one", "Original creatures and cinematics", "Airport lobby and cabin interiors", "Livery shop and progression"],
        image: "images/affiche-poursuite.webp",
        icone: "images/icone-jeu.webp",
        lien: "https://www.roblox.com/games/72982305774923",
        texteBouton: "Play on Roblox"
      },
      {
        nom: "More on the way",
        type: "In the works",
        texte: "KEEP FLYING and NOISELESS are two projects among many. The next ones will show up here."
      }
    ]
  },

  /* Tarifs : remplace "Quote" par tes prix. elements: [] cache la section. */
  services: {
    titre: "Services",
    texte: "What I can make for your project.",
    elements: [
      { titre: "3D modeling", prix: "Quote", delai: "Timeline depends on the project", texte: "Characters, creatures, vehicles and props.", points: ["Textured models", "Game-ready export", "Clean scale and pivots"] },
      { titre: "Building", prix: "Quote", delai: "Timeline depends on the project", texte: "Interiors and environments.", points: ["Themed spaces", "Lighting and mood", "Optimized scenes"] },
      { titre: "Scripting", prix: "Quote", delai: "Timeline depends on the project", texte: "Gameplay systems and tools.", points: ["Luau and Python", "Server-validated logic", "Data saving"] },
      { titre: "VFX", prix: "Quote", delai: "Timeline depends on the project", texte: "Effects and atmosphere.", points: ["Particles and beams", "Custom textures", "Synced sound"] },
      { titre: "Animation", prix: "Quote", delai: "Timeline depends on the project", texte: "Characters, creatures and mechanisms.", points: ["Rigs", "Looping animations", "Scripted motion"] },
      { titre: "Thumbnails", prix: "Quote", delai: "Timeline depends on the project", texte: "Icons and thumbnails.", points: ["3D rendered artwork", "Icons and 16:9 thumbnails", "With and without title"] }
    ]
  },

  /* Avis : cachés tant que la liste est vide. N'ajoute que de vrais avis.
     { auteur: "Pseudo", role: "Client", texte: "..." } */
  avis: [],

  /* Conditions de commande : cachées tant que la liste est vide.
     { titre: "Payment", texte: "..." } */
  conditions: [],

  apropos: {
    nomMenu: "About me",
    titre: "About me",
    accroche: "Hi, I'm Ivan. I create under the name SVET.",
    paragraphes: [
      "Horror is a theme I love, especially analog horror.",
      "I take projects from the first model to the final shot: 3D in Blender, building and Luau scripting in Roblox Studio, effects, animation, cinematics, sound and thumbnails."
    ],
    fiche: [
      { label: "Name", valeur: "Ivan" },
      { label: "Alias", valeur: "SVET" },
      { label: "Loves", valeur: "Horror" },
      { label: "Languages", valeur: "French, English, Russian" },
      { label: "Discord", valeur: "xysn" }
    ],
    /* Images sous la fiche, en volets qui s'ouvrent. centre : où se trouve le sujet
       (0 = bord gauche, 1 = bord droit), pour le volet replié. cadrage (facultatif) :
       même chose pour le volet ouvert, 0.5 par défaut. images: [] les retire. */
    images: [
      { image: "images/moi-1.webp", centre: 0.76 },
      { image: "images/moi-2.webp", centre: 0.30 },
      { image: "images/moi-3.webp", centre: 0.80, cadrage: 0.6 }
    ],
    titreOutils: "Tools I work with",
    outils: [
      { nom: "Roblox Studio", logo: "images/outil-studio.png" },
      { nom: "Blender", logo: "images/outil-blender.png" },
      { nom: "Photoshop", logo: "images/outil-photoshop.png" },
      { nom: "three.js", logo: "images/outil-three.png" },
      { nom: "Claude Code", logo: "images/outil-claude.png" },
      { nom: "Luau", logo: "images/outil-luau.png" },
      { nom: "Python", logo: "images/outil-python.png" },
      { nom: "Roblox Open Cloud", logo: "images/outil-roblox.png" },
      { nom: "FL Studio", logo: "images/outil-flstudio.png" },
      { nom: "ElevenLabs", logo: "images/outil-elevenlabs.png" }
    ]
  },

  contactTitre: "Contact me",
  contactTexte: "Send me a message on Discord."
};
