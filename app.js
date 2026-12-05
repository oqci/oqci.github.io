/* Construit la page à partir de contenu.js. Rien à modifier ici pour changer le contenu. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };
  var calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!D) {
    document.body.innerHTML = '<p style="padding:3rem;font-family:sans-serif">contenu.js could not be read. Check for a missing comma, quote or bracket in the last change (the browser console, F12, gives the line).</p>';
    return;
  }

  function el(tag, props, enfants) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "texte") n.textContent = props[k] || "";
      else if (k === "classe") n.className = props[k];
      else n.setAttribute(k, props[k]);
    });
    (enfants || []).forEach(function (e) { if (e) n.appendChild(e); });
    return n;
  }
  function liste(x) { return Array.isArray(x) ? x : []; }
  function image(src, alt) { return el("img", { src: src, alt: alt || "", loading: "lazy" }); }
  function externe(href) { return /^https?:/i.test(href); }
  function lien(href, texte, classe) {
    var p = { href: href, texte: texte, classe: classe || "" };
    if (externe(href)) { p.target = "_blank"; p.rel = "noopener"; }
    return el("a", p);
  }
  function logoDiscord() {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "currentColor"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "logo-discord");
    p.setAttribute("d", "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z");
    s.appendChild(p);
    return s;
  }
  function estDiscord(c) { return /discord/i.test(c.nom || ""); }
  function idYouTube(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
    return m ? m[1] : null;
  }
  /* Lecteur pour un fichier vidéo ou un lien YouTube */
  function lecteurVideo(v, automatique) {
    var yt = idYouTube(v.youtube || v.video || v.fichier);
    if (yt) {
      return el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + yt + (automatique ? "?autoplay=1" : ""),
        title: v.titre || "Video", loading: "lazy", allowfullscreen: "",
        allow: "autoplay; encrypted-media; picture-in-picture", referrerpolicy: "strict-origin-when-cross-origin"
      });
    }
    var props = { src: v.fichier || v.video, controls: "", preload: automatique ? "auto" : "none", playsinline: "" };
    if (v.affiche || v.image) props.poster = v.affiche || v.image;
    if (v.boucle) props.loop = "";
    var l = el("video", props);
    if (v.boucle) l.muted = true;
    if (automatique) l.autoplay = true;
    l.addEventListener("play", function () {
      document.querySelectorAll("video, audio").forEach(function (x) { if (x !== l) x.pause(); });
    });
    return l;
  }
  function taire() { document.querySelectorAll("video, audio").forEach(function (x) { x.pause(); }); }

  /* Textes simples */
  document.querySelectorAll("[data-t]").forEach(function (n) {
    n.textContent = n.getAttribute("data-t").split(".").reduce(function (o, k) { return o && o[k]; }, D) || "";
    if (!n.textContent) n.hidden = true;
  });
  var I = D.identite || {};
  document.title = (I.pseudo ? I.pseudo + " · " : "") + "Portfolio";
  ["logo-barre", "grand-logo", "apropos-logo"].forEach(function (id) {
    if (I.logo) { $(id).src = I.logo; $(id).alt = (I.pseudo || "") + " logo"; } else $(id).hidden = true;
  });
  if (I.imageFond) $("fond").src = I.imageFond; else $("fond").hidden = true;
  var statut = I.disponible ? I.texteDisponible : I.texteIndisponible;
  $("statut").classList.toggle("ferme", !I.disponible);
  $("statut").querySelector("span").textContent = statut || "";
  $("statut").hidden = !statut;
  $("pied").textContent = "© " + new Date().getFullYear() + " " + (I.pseudo || "") + " · Portfolio";

  liste(D.chiffres).forEach(function (c) {
    $("chiffres").appendChild(el("div", {}, [el("dt", { texte: c.label }), el("dd", { texte: c.valeur })]));
  });
  $("chiffres").hidden = !liste(D.chiffres).length;

  /* Compteur façon cassette */
  var secondes = 0;
  setInterval(function () {
    secondes++;
    var h = Math.floor(secondes / 3600), m = Math.floor(secondes / 60) % 60, s = secondes % 60;
    $("compteur").textContent = h + ":" + ("0" + m).slice(-2) + ":" + ("0" + s).slice(-2);
  }, 1000);

  /* Mot qui s'écrit tout seul */
  (function () {
    var cible = $("mot"), mots = liste(I.mots), m = 0, n = 0, sens = 1;
    if (!mots.length) { cible.parentNode.hidden = true; return; }
    if (calme) { cible.textContent = mots[0]; return; }
    (function pas() {
      n += sens;
      cible.textContent = mots[m].slice(0, n);
      var attente = sens > 0 ? 85 : 40;
      if (n >= mots[m].length) { sens = -1; attente = 1900; }
      else if (n <= 0) { sens = 1; m = (m + 1) % mots.length; attente = 300; }
      setTimeout(pas, attente);
    })();
  })();

  /* Copier un pseudo */
  var minuteur;
  function bulle(texte) {
    $("bulle").textContent = texte;
    $("bulle").classList.add("vue");
    clearTimeout(minuteur);
    minuteur = setTimeout(function () { $("bulle").classList.remove("vue"); }, 2200);
  }
  function copier(nom, texte) {
    var ok = function () { bulle("Copied: " + texte); };
    var rate = function () { bulle(nom + ": " + texte); };
    if (navigator.clipboard) navigator.clipboard.writeText(texte).then(ok, rate); else rate();
  }

  /* Bouton secondaire de l'accueil : copie le premier pseudo renseigné */
  var premier = liste(D.contacts).filter(function (c) { return c.valeur; })[0];
  var haut = $("contact-haut");
  if (premier) {
    if (estDiscord(premier)) haut.appendChild(logoDiscord());
    haut.appendChild(el("span", { texte: premier.nom + ": " + premier.valeur }));
    haut.addEventListener("click", function () { copier(premier.nom, premier.valeur); });
  } else {
    haut.textContent = "Contact me";
    haut.addEventListener("click", function () { $("contact").scrollIntoView(); });
  }

  /* Visionneuse : image ou vidéo, toujours entière */
  var serie = [], rang = 0, retour = null;
  function montrer(i) {
    rang = (i + serie.length) % serie.length;
    var s = serie[rang], scene = $("visio-scene");
    scene.textContent = "";
    if (s.video) scene.appendChild(lecteurVideo(s, true));
    else if (s.image) scene.appendChild(el("img", { src: s.image, alt: s.titre || "" }));
    $("visio-titre").textContent = s.titre || "";
    $("visio-texte").textContent = [s.texte, s.outils, serie.length > 1 ? (rang + 1) + " / " + serie.length : ""].filter(Boolean).join(" · ");
    $("visio-lien").hidden = !s.lien;
    if (s.lien) $("visio-lien").href = s.lien;
    $("visio-avant").hidden = $("visio-apres").hidden = serie.length < 2;
  }
  function ouvrir(elements, i, origine) {
    serie = elements; retour = origine;
    taire();
    $("visio").hidden = false;
    document.body.style.overflow = "hidden";
    montrer(i);
    $("visio-fermer").focus();
  }
  function fermer() {
    $("visio").hidden = true;
    $("visio-scene").textContent = "";
    document.body.style.overflow = "";
    if (retour) retour.focus({ preventScroll: true });
  }
  $("visio-avant").addEventListener("click", function () { montrer(rang - 1); });
  $("visio-apres").addEventListener("click", function () { montrer(rang + 1); });
  $("visio-fermer").addEventListener("click", fermer);
  $("visio").addEventListener("click", function (e) { if (e.target === $("visio-scene")) fermer(); });
  document.addEventListener("keydown", function (e) {
    if ($("visio").hidden) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowLeft") montrer(rang - 1);
    if (e.key === "ArrowRight") montrer(rang + 1);
    if (e.key === "Tab") {
      var b = Array.prototype.filter.call($("visio").querySelectorAll("button, a"), function (x) { return !x.hidden; });
      var k = b.indexOf(document.activeElement);
      e.preventDefault();
      b[(k + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    }
  });

  /* Une image entière avec son nom dessous ; la largeur de la carte suit le format de l'image */
  function carte(t, serieComplete, i) {
    var yt = idYouTube(t.video);
    var apercu = t.image || (yt ? "https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg" : "");
    var img = apercu ? image(apercu, t.titre) : null;
    var c = el("button", { type: "button", classe: "carte" + (t.video ? " film" : "") }, [
      el("span", { classe: "cadre" }, [img]),
      el("span", { classe: "nom" }, [el("b", { texte: t.titre }), t.outils ? el("small", { texte: t.outils }) : null])
    ]);
    if (img) img.addEventListener("load", function () {
      if (img.naturalHeight) c.style.setProperty("--r", (img.naturalWidth / img.naturalHeight).toFixed(3));
    });
    c.addEventListener("click", function () { ouvrir(serieComplete, i, c); });
    return c;
  }
  function grille(travaux) {
    return el("div", { classe: "grille" }, travaux.map(function (t, i) { return carte(t, travaux, i); }));
  }
  function galerie(G) {
    var travaux = liste(G.travaux);
    if (!travaux.length) return null;
    return el("div", { classe: "groupe" }, [G.titre ? el("h3", { classe: "sous", texte: G.titre }) : null, grille(travaux)]);
  }

  /* Images rangées par onglets : toutes les vues de la variante choisie sont affichées */
  function selecteur(S) {
    var elements = liste(S.elements);
    if (!elements.length) return null;
    var onglets = el("div", { classe: "filtres", role: "group", "aria-label": S.titre || "Variants" });
    var legendeTexte = el("p", { classe: "legende" }), zone = el("div");
    function choisir(s, bouton) {
      Array.prototype.forEach.call(onglets.children, function (x) { x.setAttribute("aria-pressed", String(x === bouton)); });
      legendeTexte.textContent = s.texte || "";
      taire();
      zone.textContent = "";
      /* Une variante animée se montre en vidéo, qui se lance quand on la choisit */
      if (s.video) {
        var film = lecteurVideo({ titre: s.nom, fichier: s.video, affiche: s.affiche, boucle: true }, !!bouton.dataset.choisi);
        zone.appendChild(el("div", { classe: "videos" }, [el("figure", {}, [film])]));
        if (bouton.dataset.choisi && film.play) film.play().catch(function () {});
      }
      if (liste(s.images).length) zone.appendChild(grille(s.images.map(function (src, i) { return { image: src, titre: s.nom + " · " + (i + 1) }; })));
    }
    var depart = Math.max(0, Math.min(S.ouvert || 0, elements.length - 1));
    var boutons = elements.map(function (s) {
      var b = el("button", { type: "button", texte: s.nom });
      if (s.couleur) b.style.setProperty("--pastille", s.couleur);
      b.addEventListener("click", function () { b.dataset.choisi = "1"; choisir(s, b); });
      onglets.appendChild(b);
      return b;
    });
    choisir(elements[depart], boutons[depart]);
    return el("div", { classe: "groupe" }, [S.titre ? el("h3", { classe: "sous", texte: S.titre }) : null, onglets, legendeTexte, zone]);
  }

  function legende(x) {
    return el("figcaption", {}, [el("h3", { texte: x.titre }), x.texte ? el("p", { texte: x.texte }) : null]);
  }
  function videos(v) {
    if (!liste(v).length) return null;
    return el("div", { classe: "groupe videos" }, v.map(function (x) { return el("figure", {}, [lecteurVideo(x, false), legende(x)]); }));
  }
  function audios(a) {
    if (!liste(a).length) return null;
    return el("div", { classe: "groupe audios" }, a.map(function (x) {
      var son = el("audio", { src: x.fichier, controls: "", preload: "none" });
      son.addEventListener("play", function () {
        document.querySelectorAll("video, audio").forEach(function (y) { if (y !== son) y.pause(); });
      });
      return el("figure", { classe: "fiche" }, [legende(x), son]);
    }));
  }
  function fiches(f) {
    if (!liste(f).length) return null;
    return el("div", { classe: "groupe systemes" }, f.map(function (x) {
      return el("article", { classe: "fiche" }, [
        x.image ? image(x.image, x.titre) : null,
        el("h3", { texte: x.titre }),
        x.texte ? el("p", { texte: x.texte }) : null,
        x.lien ? el("footer", {}, [lien(x.lien, (x.texteLien || "Open") + " →")]) : null
      ]);
    }));
  }

  /* Tout ce qu'une rubrique ou une catégorie peut contenir */
  function blocs(x) {
    return [x.selecteur ? selecteur(x.selecteur) : null, videos(x.videos), audios(x.audios), fiches(x.fiches), galerie({ travaux: x.travaux })]
      .concat(liste(x.galeries).map(galerie))
      .filter(Boolean);
  }
  function compter(x) {
    var n = liste(x.travaux).length + liste(x.videos).length + liste(x.audios).length + liste(x.fiches).length;
    liste(x.galeries).forEach(function (g) { n += liste(g.travaux).length; });
    if (x.selecteur) liste(x.selecteur.elements).forEach(function (e) { n += liste(e.images).length + (e.video ? 1 : 0); });
    liste(x.categories).forEach(function (k) { if (!k.masquee) n += compter(k); });
    return n;
  }
  function bientot() { return el("p", { classe: "bientot", texte: "Coming soon" }); }

  /* Sous-catégories : un bouton chacune, une seule affichée à la fois.
     Le contenu n'est construit qu'à la première ouverture. */
  function onglets(categories) {
    var barre = el("div", { classe: "categories", role: "group", "aria-label": "Categories" });
    var panneaux = categories.map(function () { return el("div", { classe: "panneau" }); });
    function voir(n) {
      taire();
      var p = panneaux[n];
      if (!p.childElementCount) {
        var dedans = blocs(categories[n]);
        (dedans.length ? dedans : [bientot()]).forEach(function (x) { p.appendChild(x); });
      }
      panneaux.forEach(function (x, i) { x.hidden = i !== n; });
      Array.prototype.forEach.call(barre.children, function (b, i) { b.setAttribute("aria-pressed", String(i === n)); });
    }
    categories.forEach(function (k, i) {
      var b = el("button", { type: "button", texte: k.nom });
      b.addEventListener("click", function () { voir(i); });
      barre.appendChild(b);
    });
    voir(0);
    return (categories.length > 1 ? [barre] : []).concat(panneaux);
  }

  /* Rubriques : une case dans « My work », une page à part quand on clique */
  var pris = { accueil: 1, travaux: 1, rubriques: 1, projets: 1, services: 1, avis: 1, conditions: 1, apropos: 1, contact: 1, menu: 1, visio: 1, fond: 1, fiche: 1, outils: 1 };
  function identifiant(r) {
    var base = String(r.id || r.nom || "section").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
    var id = base, n = 2;
    while (pris[id] || $(id)) id = base + "-" + n++;
    pris[id] = 1;
    return id;
  }
  var rubriques = liste(D.rubriques).filter(function (r) { return !r.masquee; }).map(function (r) { return { r: r, id: identifiant(r), page: null }; });

  rubriques.forEach(function (x) {
    var n = compter(x.r);
    $("cases").appendChild(el("a", { classe: "case", href: "#" + x.id }, [
      el("div", { classe: "vignette" }, [x.r.image ? image(x.r.image) : null]),
      el("span", {}, [el("b", { texte: x.r.nom }), el("small", { texte: n ? n + (n > 1 ? " items" : " item") : "Soon" })])
    ]));
  });
  $("travaux").hidden = !rubriques.length;
  document.querySelector('.boutons a[href="#travaux"]').hidden = !rubriques.length;

  function construire(x) {
    var r = x.r;
    var categories = liste(r.categories).filter(function (k) { return !k.masquee; });
    var contenu = blocs(r);
    if (categories.length) contenu = contenu.concat(onglets(categories));
    if (!contenu.length) contenu = [bientot()];
    var autres = el("nav", { classe: "autres", "aria-label": "Other categories" }, rubriques.map(function (y) {
      var a = el("a", { href: "#" + y.id, texte: y.r.nom });
      if (y === x) a.setAttribute("aria-current", "page");
      return a;
    }));
    var tete = [el("div", { classe: "retour" }, [el("a", { href: "#travaux", texte: "← My work" }), autres]), el("h2", { texte: r.nom }), el("p", { classe: "chapo", texte: r.texte })];
    x.page = el("section", { classe: "bloc rubrique", id: x.id }, [el("div", { classe: "large" }, tete.concat(contenu))]);
    $("rubriques").appendChild(x.page);
  }

  /* Bande défilante : chaque piste est répétée pour boucler sans couture */
  var defile = liste(D.defile);
  $("defile").hidden = !defile.length;
  var moitie = Math.ceil(defile.length / 2);
  [defile.slice(0, moitie), defile.slice(moitie)].forEach(function (part, i) {
    if (!part.length) return;
    var serieImages = part;
    while (serieImages.length < 5) serieImages = serieImages.concat(part);
    serieImages.concat(serieImages).forEach(function (src) { $("piste-" + (i + 1)).appendChild(el("img", { src: src, alt: "" })); });
  });

  var menuEntrees = [];
  if (rubriques.length) menuEntrees.push(["travaux", D.titreTravaux || "My work"]);

  /* Projets */
  var P = D.projets || {};
  liste(P.elements).forEach(function (j) {
    var grande = null;
    if (j.image) {
      grande = el("button", { type: "button", classe: "agrandir", "aria-label": "Enlarge" }, [image(j.image, j.nom)]);
      grande.addEventListener("click", function () { ouvrir([{ image: j.image, titre: j.nom, texte: j.type, lien: j.lien }], 0, grande); });
    }
    $("liste-projets").appendChild(el("article", { classe: "projet apparait" + (grande ? "" : " sans-image") }, [
      grande,
      el("div", { classe: "projet-texte" }, [
        el("div", { classe: "projet-tete" }, [
          j.icone ? image(j.icone) : null,
          el("div", {}, [el("h3", { texte: j.nom }), j.type ? el("p", { texte: j.type }) : null])
        ]),
        j.texte ? el("p", { texte: j.texte }) : null,
        liste(j.points).length ? el("ul", {}, j.points.map(function (p) { return el("li", { texte: p }); })) : null,
        j.lien ? lien(j.lien, (j.texteBouton || "View project") + " →", "btn plein") : null
      ])
    ]));
  });
  if (liste(P.elements).length) menuEntrees.push(["projets", P.nomMenu || P.titre || "Projects"]);
  else $("projets").hidden = true;

  /* Services */
  var S = D.services || {};
  liste(S.elements).forEach(function (s) {
    $("liste-services").appendChild(el("article", { classe: "service" }, [
      el("h3", { texte: s.titre }),
      s.prix ? el("div", {}, [el("span", { classe: "prix", texte: s.prix }), s.delai ? el("span", { classe: "delai", texte: s.delai }) : null]) : null,
      s.texte ? el("p", { texte: s.texte }) : null,
      el("ul", {}, liste(s.points).map(function (p) { return el("li", { texte: p }); })),
      el("a", { classe: "btn verre", href: "#contact", texte: "Request" })
    ]));
  });
  if (liste(S.elements).length) menuEntrees.push(["services", S.titre || "Services"]);
  else $("services").hidden = true;

  /* Avis et conditions */
  liste(D.avis).forEach(function (a) {
    $("liste-avis").appendChild(el("article", { classe: "fiche" }, [el("p", { texte: "“" + a.texte + "”" }), el("footer", { texte: a.auteur + (a.role ? " · " + a.role : "") })]));
  });
  if (liste(D.avis).length) menuEntrees.push(["avis", "Reviews"]); else $("avis").hidden = true;
  liste(D.conditions).forEach(function (c) {
    $("liste-conditions").appendChild(el("div", {}, [el("h3", { texte: c.titre }), el("p", { texte: c.texte })]));
  });
  if (!liste(D.conditions).length) $("conditions").hidden = true;

  /* About me */
  var A = D.apropos || {};
  liste(A.paragraphes).forEach(function (p) { $("apropos-texte").appendChild(el("p", { texte: p })); });
  liste(A.fiche).forEach(function (f) { $("fiche").appendChild(el("div", {}, [el("dt", { texte: f.label }), el("dd", { texte: f.valeur })])); });
  liste(A.outils).forEach(function (o) {
    var t = typeof o === "string" ? { nom: o } : o;
    $("outils").appendChild(el("li", {}, [t.logo ? el("img", { src: t.logo, alt: "", loading: "lazy" }) : null, el("span", { texte: t.nom })]));
  });
  if (A.titre || liste(A.paragraphes).length) menuEntrees.push(["apropos", A.nomMenu || "About me"]); else $("apropos").hidden = true;

  /* Images en volets inclinés : un seul ouvert, les autres en tranches.
     Survol ou clic pour changer ; défilement tout seul quand on n'y touche pas. */
  (function () {
    var images = liste(A.images), zone = $("moi-images");
    if (!images.length) return;
    zone.hidden = false;
    var piste = el("div", { classe: "volets-piste" }), actif = 0, occupe = false;
    var volets = images.map(function (x, i) {
      var img = image(x.image, x.titre || "Picture " + (i + 1));
      var v = el("button", { type: "button", classe: "volet", "aria-label": x.titre || "Picture " + (i + 1) }, [
        el("span", { classe: "volet-fond" }, [img]),
        el("span", { classe: "volet-num", texte: ("0" + (i + 1)).slice(-2) })
      ]);
      v.style.setProperty("--centre", typeof x.centre === "number" ? x.centre : 0.5);
      v.style.setProperty("--cadrage", typeof x.cadrage === "number" ? x.cadrage : 0.5);
      v.addEventListener("focus", function () { if (v.matches(":focus-visible")) choisir(i); });
      piste.appendChild(v);
      return v;
    });
    var TRANCHE = 52, DEBORD = 26, PENTE = Math.tan(8 * Math.PI / 180);
    function largeurOuverte() { return zone.clientWidth - (images.length - 1) * TRANCHE; }
    /* Toutes les largeurs sont posées ensemble : leur somme reste constante pendant l'animation.
       Le premier et le dernier volet dépassent du cadre pour que les bords inclinés ne laissent pas de trou. */
    function disposer() {
      if (!zone.clientWidth) return;
      volets.forEach(function (v, i) {
        var debord = (i === 0 ? DEBORD : 0) + (i === images.length - 1 ? DEBORD : 0);
        v.style.flexBasis = (i === actif ? largeurOuverte() : TRANCHE) + debord + "px";
      });
      /* assez large pour couvrir le volet ouvert, bords inclinés compris */
      zone.style.setProperty("--ouvert", Math.max(200, largeurOuverte() + 76) + "px");
    }
    function choisir(n) {
      actif = n;
      volets.forEach(function (v, i) { v.classList.toggle("ouvert", i === n); v.setAttribute("aria-expanded", String(i === n)); });
      disposer();
    }
    /* Volet visé par le curseur, calculé sur la disposition d'arrivée et non sur les volets en train
       de glisser : sinon ils passent sous le curseur et s'ouvrent l'un après l'autre en boucle. */
    function vise(e) {
      var r = zone.getBoundingClientRect();
      var x = e.clientX - r.left - zone.clientLeft, y = e.clientY - r.top - zone.clientTop;
      var droit = x + PENTE * (y - zone.clientHeight / 2), bord = 0;
      for (var i = 0; i < images.length - 1; i++) {
        bord += i === actif ? largeurOuverte() : TRANCHE;
        if (droit < bord) return i;
      }
      return images.length - 1;
    }
    zone.appendChild(piste);
    zone.addEventListener("pointerenter", function () { occupe = true; });
    zone.addEventListener("pointerleave", function () { occupe = false; });
    zone.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var n = vise(e);
      if (n !== actif) choisir(n);
    });
    zone.addEventListener("click", function (e) {
      /* e.detail vaut 0 quand le clic vient du clavier */
      var n = e.detail ? vise(e) : volets.indexOf(e.target.closest(".volet"));
      if (n < 0) return;
      if (n === actif) ouvrir(images.map(function (y, k) { return { image: y.image, titre: y.titre || "Picture " + (k + 1) }; }), n, volets[n]);
      else choisir(n);
    });
    if (window.ResizeObserver) new ResizeObserver(disposer).observe(zone);
    window.addEventListener("resize", disposer);
    choisir(0);
    if (!calme && images.length > 1) setInterval(function () {
      if (!occupe && !zone.contains(document.activeElement) && $("visio").hidden) choisir((actif + 1) % images.length);
    }, 3800);
  })();

  /* Contacts */
  liste(D.contacts).forEach(function (c) {
    var classe = "moyen" + (estDiscord(c) ? " discord" : "");
    var textes = function (sous) { return el("span", {}, [el("b", { texte: c.nom }), el("small", { texte: sous })]); };
    var n;
    if (c.valeur && !c.lien) {
      n = el("button", { type: "button", classe: classe }, [textes(c.valeur + " · click to copy")]);
      n.addEventListener("click", function () { copier(c.nom, c.valeur); });
    } else if (c.lien) {
      n = lien(c.lien, "", classe);
      n.appendChild(textes(c.valeur || "Open"));
    } else n = el("div", { classe: classe + " vide" }, [textes("to be added")]);
    if (estDiscord(c)) n.insertBefore(logoDiscord(), n.firstChild);
    $("liste-contacts").appendChild(n);
  });
  menuEntrees.push(["contact", "Contact"]);

  /* Menu et barre */
  menuEntrees.forEach(function (m) { $("menu").appendChild(el("a", { href: "#" + m[0], texte: m[1] })); });
  function menu(ouvert) {
    $("barre").classList.toggle("ouverte", ouvert);
    $("burger").setAttribute("aria-expanded", String(ouvert));
  }
  $("burger").addEventListener("click", function () { menu(!$("barre").classList.contains("ouverte")); });
  $("menu").addEventListener("click", function (e) { if (e.target.tagName === "A") menu(false); });
  function ajuster() {
    var b = $("barre");
    b.classList.remove("compacte");
    if ($("menu").scrollWidth > $("menu").clientWidth + 1 || b.scrollWidth > b.clientWidth + 1) b.classList.add("compacte");
  }
  window.addEventListener("resize", ajuster);
  window.addEventListener("load", ajuster);
  if (document.fonts) document.fonts.ready.then(ajuster);
  ajuster();

  var liens = Array.prototype.slice.call($("menu").querySelectorAll("a"));
  var enRubrique = false;
  function suivre() {
    $("barre").classList.toggle("defilee", window.scrollY > 30 || enRubrique);
    var actif = null, meilleur = -Infinity;
    liens.forEach(function (a) {
      var id = a.getAttribute("href").slice(1), s = $(id);
      if (enRubrique) { if (id === "travaux") actif = a; return; }
      if (!s || s.hidden) return;
      var y = s.getBoundingClientRect().top;
      if (y < window.innerHeight * .4 && y > meilleur) { meilleur = y; actif = a; }
    });
    liens.forEach(function (a) { a.classList.toggle("actif", a === actif); });
  }
  window.addEventListener("scroll", suivre, { passive: true });

  /* Navigation : l'adresse (#builds, #apropos...) décide de la page affichée */
  function aller(premiereFois) {
    var id = location.hash.slice(1);
    var choisie = rubriques.filter(function (x) { return x.id === id; })[0];
    var venaitDeRubrique = enRubrique;
    taire();
    if (choisie && !choisie.page) construire(choisie);
    rubriques.forEach(function (x) { if (x.page) x.page.hidden = x !== choisie; });
    enRubrique = !!choisie;
    $("page-accueil").hidden = enRubrique;
    var cible = !enRubrique && id && $(id);
    if (enRubrique) window.scrollTo({ top: 0, behavior: "instant" });
    else if (cible && (premiereFois || venaitDeRubrique)) cible.scrollIntoView({ behavior: "instant" });
    suivre();
  }
  window.addEventListener("hashchange", function () { aller(false); });
  aller(true);

  /* Apparition en douceur (le contenu reste visible si le navigateur ne le gère pas) */
  if (!calme && "IntersectionObserver" in window) {
    var guetteur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.remove("attend"); guetteur.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll(".apparait").forEach(function (n) {
      if (n.getBoundingClientRect().top > window.innerHeight) { n.classList.add("attend"); guetteur.observe(n); }
    });
  }
})();
