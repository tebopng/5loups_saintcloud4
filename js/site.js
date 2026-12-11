// =====================================================================
//  5LOUPS : affichage automatique à partir de js/donnees.js
//  Ce fichier n'a pas besoin d'être modifié.
// =====================================================================
(function () {
  "use strict";

  // ---------- Outils ----------
  function el(tag, props, enfants) {
    const n = document.createElement(tag);
    if (props) {
      for (const k in props) {
        if (k === "class") n.className = props[k];
        else if (k === "text") n.textContent = props[k];
        else if (k === "style") n.style.cssText = props[k];
        else n.setAttribute(k, props[k]);
      }
    }
    (enfants || []).forEach(e => n.append(e));
    return n;
  }
  const $ = id => document.getElementById(id);
  function jour(dateTexte, heure) {
    const d = new Date(dateTexte + "T" + (heure || "00:00") + ":00");
    return isNaN(d) ? null : d;
  }
  function aujourdhui() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function majuscule(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function dateLongue(d) { return majuscule(d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })); }
  function heureFr(h) { return h ? h.replace(":", " h ") : ""; }
  const deux = n => String(n).padStart(2, "0");

  // ---------- En-tête : opaque après défilement ----------
  const entete = document.querySelector(".entete");
  if (entete) {
    const maj = () => entete.classList.toggle("defile", window.scrollY > 40);
    maj();
    window.addEventListener("scroll", maj, { passive: true });
  }

  // ---------- Calendrier : outils communs ----------
  const FOUILLEUSE = { gymnase: "Gymnase de la Fouilleuse", ville: "Saint-Cloud" };
  function matchs() {
    if (typeof CALENDRIER === "undefined") return [];
    const defaut = typeof HEURE_PAR_DEFAUT !== "undefined" ? HEURE_PAR_DEFAUT : "20:30";
    return CALENDRIER
      .map(m => ({ ...m, heure: m.heure || defaut, quand: jour(m.date, m.heure || defaut) }))
      .filter(m => m.quand)
      .sort((a, b) => a.quand - b.quand);
  }
  function lieuDe(m) {
    const g = m.domicile ? { gymnase: m.gymnase || FOUILLEUSE.gymnase, ville: m.ville || FOUILLEUSE.ville } : { gymnase: m.gymnase, ville: m.ville };
    const texte = [g.gymnase, g.ville].filter(Boolean).join(", ");
    const lien = texte ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(texte) : "";
    return { texte, lien };
  }
  function issue(score) {
    const [a, b] = String(score || "").split("-").map(Number);
    if (isNaN(a) || isNaN(b)) return null;
    return { victoire: a > b, nous: a, eux: b };
  }
  function prochain() {
    const limite = Date.now() - 2 * 3600000; // un match reste « en cours » 2 h
    return matchs().find(m => !m.score && m.quand.getTime() > limite) || null;
  }

  // ---------- Prochain match + compte à rebours ----------
  function prochainMatch() {
    const zone = $("prochain-match");
    if (!zone) return;
    const m = prochain();
    if (!m) {
      zone.querySelector("[data-quand]").textContent = "fin de saison";
      zone.querySelector(".affiche").replaceChildren(el("p", { class: "compteur-texte", text: "La saison est terminée. Rendez-vous l'an prochain !" }));
      zone.querySelector("[data-lieu]").textContent = "";
      return;
    }
    zone.querySelector("[data-adversaire]").textContent = m.adversaire;
    const blason = zone.querySelector("[data-blason]");
    if (blason) blason.textContent = m.adversaire.split(/\s+/).map(mot => /^\d+$/.test(mot) ? mot : mot.charAt(0)).join("").slice(0, 3).toUpperCase();
    zone.querySelector("[data-quand]").textContent = (m.journee ? "J" + m.journee + " · " : "") + dateLongue(m.quand) + " · " + heureFr(m.heure);
    const lieu = lieuDe(m);
    const ligne = zone.querySelector("[data-lieu]");
    ligne.replaceChildren((m.domicile ? "À domicile · " : "À l'extérieur · "));
    if (lieu.texte) ligne.append(el("a", { href: lieu.lien, target: "_blank", rel: "noopener", text: lieu.texte }));
    if (m.note) ligne.append(" (" + m.note + ")");

    const compteur = zone.querySelector("[data-compteur]");
    const case_ = (valeur, label, rose) =>
      el("div", { class: "compteur-case" + (rose ? " rose" : "") }, [el("strong", { text: valeur }), el("span", { text: label })]);
    function rafraichir() {
      compteur.replaceChildren();
      const reste = m.quand - new Date();
      if (reste <= 0) { compteur.append(el("p", { class: "compteur-texte", text: "C'est parti, allez la meute !" })); return false; }
      const s = Math.floor(reste / 1000);
      compteur.append(
        case_(deux(Math.floor(s / 86400)), "jours"),
        case_(deux(Math.floor(s % 86400 / 3600)), "heures"),
        case_(deux(Math.floor(s % 3600 / 60)), "minutes"),
        case_(deux(s % 60), "secondes", true)
      );
      return true;
    }
    if (rafraichir()) { const t = setInterval(() => { if (!rafraichir()) clearInterval(t); }, 1000); }
  }

  // ---------- Onglet Calendrier ----------
  function calendrier() {
    const zone = $("calendrier");
    if (!zone) return;
    const liste = matchs();
    if (!liste.length) { zone.append(el("p", { class: "vide", text: "Le calendrier arrive bientôt." })); return; }
    const p = prochain();
    const estSuivant = m => p && m.date === p.date && m.adversaire === p.adversaire;
    let mois = "";
    let ul = null;
    liste.forEach(m => {
      const nomMois = majuscule(m.quand.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }));
      if (nomMois !== mois) {
        mois = nomMois;
        zone.append(el("h3", { class: "cal-mois", text: mois }));
        ul = el("ol", { class: "cal-liste" });
        zone.append(ul);
      }
      const res = issue(m.score);
      const lieu = lieuDe(m);
      const infos = el("div", { class: "cal-infos" }, [
        el("p", { class: "cal-adversaire" }, [el("span", { class: "cal-lieu-badge " + (m.domicile ? "dom" : "ext"), text: m.domicile ? "Dom." : "Ext." }), " " + m.adversaire]),
        el("p", { class: "cal-detail" }, [heureFr(m.heure) + (m.journee ? " · J" + m.journee : "") + (lieu.texte ? " · " : "")].concat(
          lieu.texte ? [el("a", { href: lieu.lien, target: "_blank", rel: "noopener", text: lieu.texte })] : [],
          m.note ? [" (" + m.note + ")"] : []))
      ]);
      let etat;
      if (res) etat = el("div", { class: "cal-score" }, [el("span", { class: "pastille " + (res.victoire ? "v" : "d"), text: res.victoire ? "V" : "D" }), el("strong", { text: res.nous + "-" + res.eux })]);
      else if (estSuivant(m)) etat = el("span", { class: "cal-etat prochain", text: "Prochain match" });
      else if (m.quand < new Date()) etat = el("span", { class: "cal-etat", text: "Score à venir" });
      else etat = el("span", { class: "cal-etat", text: "À venir" });
      ul.append(el("li", { class: "cal-match" + (estSuivant(m) ? " suivant" : "") + (res ? " joue" : "") }, [
        el("div", { class: "cal-date" }, [el("strong", { text: m.quand.getDate() }), el("span", { text: m.quand.toLocaleDateString("fr-FR", { weekday: "short" }) })]),
        infos,
        etat
      ]));
    });
    const bilan = $("bilan");
    if (bilan) {
      const joues = liste.filter(m => issue(m.score));
      const v = joues.filter(m => issue(m.score).victoire).length;
      bilan.textContent = joues.length ? v + " victoire" + (v > 1 ? "s" : "") + ", " + (joues.length - v) + " défaite" + (joues.length - v > 1 ? "s" : "") + " · " + (liste.length - joues.length) + " match" + (liste.length - joues.length > 1 ? "s" : "") + " à jouer" : "";
    }
  }

  // ---------- Classement ----------
  function classementTrie() {
    const eq = CLASSEMENT.equipes.slice().sort((a, b) => b.points - a.points);
    let rang = 0;
    return eq.map((e, i) => {
      if (i === 0 || e.points !== eq[i - 1].points) rang = i + 1;
      return { ...e, rang, nous: /5\s*LOUPS/i.test(e.nom) };
    });
  }
  function classement() {
    if (typeof CLASSEMENT === "undefined") return;
    const liste = classementTrie();
    const max = Math.max(1, ...liste.map(e => e.points));
    document.querySelectorAll("[data-journee]").forEach(n => n.textContent = CLASSEMENT.journee);
    document.querySelectorAll("[data-poule]").forEach(n => n.textContent = CLASSEMENT.poule);

    [["classement-court", 5], ["classement-complet", 99]].forEach(([id, nb]) => {
      const zone = $(id);
      if (!zone) return;
      liste.slice(0, nb).forEach(e => {
        zone.append(el("li", { class: "ligne-classement" + (e.nous ? " nous" : "") }, [
          el("span", { class: "rang", text: e.rang }),
          el("span", { class: "equipe", text: e.nom }),
          el("span", { class: "points", text: e.points + " pts" }),
          el("span", { class: "barre", "aria-hidden": "true" }, [el("span", { style: "width:" + Math.round(e.points / max * 100) + "%" })])
        ]));
      });
    });
  }

  // ---------- Derniers résultats ----------
  function resultats() {
    const zone = $("resultats");
    if (!zone) return;
    const liste = matchs().filter(m => issue(m.score)).reverse().slice(0, 5);
    if (!liste.length) { zone.append(el("p", { class: "vide", text: "Les résultats de la saison arrivent bientôt." })); return; }
    liste.forEach(m => {
      const r = issue(m.score);
      zone.append(el("li", { class: "resultat" }, [
        el("span", { class: "pastille " + (r.victoire ? "v" : "d"), text: r.victoire ? "V" : "D" }),
        el("span", { class: "res-date", text: m.quand.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) }),
        el("span", { class: "res-match", text: (m.domicile ? "vs " : "@ ") + m.adversaire }),
        el("strong", { class: "res-score", text: r.nous + "-" + r.eux })
      ]));
    });
  }

  // ---------- Événements ----------
  function carteEvenement(e) {
    const d = jour(e.date);
    let quand = dateLongue(d);
    if (e.heure) quand += " à " + heureFr(e.heure);
    if (e.lieu) quand += " · " + e.lieu;
    const contenu = el("div", { class: "evt-contenu" }, [
      el("p", { class: "surtitre", text: "Vie du club" }),
      el("h3", { text: e.titre }),
      el("p", { class: "evt-quand", text: quand }),
      el("p", { text: e.description || "" })
    ]);
    if (e.lien) {
      const a = el("a", { class: "bouton", href: e.lien, text: e.bouton || "En savoir plus" });
      if (/^https?:/.test(e.lien)) { a.target = "_blank"; a.rel = "noopener"; }
      contenu.append(a);
    }
    return el("article", { class: "evenement" }, [
      el("div", { class: "evt-date" }, [el("strong", { text: d.getDate() }), el("span", { text: d.toLocaleDateString("fr-FR", { month: "short" }) })]),
      contenu
    ]);
  }
  function evenements() {
    if (typeof EVENEMENTS === "undefined") return;
    const aVenir = EVENEMENTS.filter(e => jour(e.date) && jour(e.date) >= aujourdhui()).sort((a, b) => jour(a.date) - jour(b.date));
    const vide = () => el("p", { class: "vide", text: "Pas d'événement prévu pour le moment. Suivez-nous sur Instagram pour ne rien rater." });
    const une = $("evenement-une");
    if (une) une.append(aVenir.length ? carteEvenement(aVenir[0]) : vide());
    const tous = $("evenements");
    if (tous) aVenir.length ? aVenir.forEach(e => tous.append(carteEvenement(e))) : tous.append(vide());
  }

  // ---------- Onglets (page Matchs) ----------
  function onglets() {
    const liste = document.querySelector("[role=tablist]");
    if (!liste) return;
    const boutons = [...liste.querySelectorAll("[role=tab]")];
    function ouvrir(b) {
      boutons.forEach(x => {
        const actif = x === b;
        x.setAttribute("aria-selected", actif);
        x.tabIndex = actif ? 0 : -1;
        $(x.getAttribute("aria-controls")).hidden = !actif;
      });
    }
    boutons.forEach((b, i) => {
      b.addEventListener("click", () => ouvrir(b));
      b.addEventListener("keydown", ev => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        const suivant = boutons[(i + (ev.key === "ArrowRight" ? 1 : boutons.length - 1)) % boutons.length];
        suivant.focus(); ouvrir(suivant);
      });
    });
    const cible = boutons.find(b => "#" + b.id.replace("tab-", "") === location.hash);
    if (cible) ouvrir(cible);
  }

  // ---------- Apparition au défilement ----------
  function apparitions() {
    const blocs = document.querySelectorAll(".apparait");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocs.forEach(b => b.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(entrees => entrees.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    }), { threshold: 0.12 });
    blocs.forEach(b => obs.observe(b));
  }

  document.documentElement.classList.add("js");
  [prochainMatch, calendrier, classement, resultats, evenements, onglets, apparitions].forEach(f => {
    try { f(); } catch (err) { console.error("5LOUPS :", f.name, err); }
  });
})();
