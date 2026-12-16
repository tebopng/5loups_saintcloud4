// =====================================================================
//  DONNÉES DU SITE 5LOUPS : MATCHS, CLASSEMENT ET ÉVÉNEMENTS
//  (les joueurs, photos et textes sont directement dans les pages HTML)
//  ---------------------------------------------------------------------
//  Règles :
//  - les dates s'écrivent "AAAA-MM-JJ" (ex. "2027-01-20")
//  - les heures s'écrivent "HH:MM" (ex. "20:30")
//  - laissez "" quand une information est inconnue
//  - gardez la virgule après chaque bloc { ... }
//  - n'utilisez pas de guillemets droits " à l'intérieur d'un texte
// =====================================================================


// ---------- CALENDRIER ET RÉSULTATS ----------
// Un bloc par match. Le site en déduit tout seul le prochain match
// (compte à rebours), l'onglet Calendrier et les derniers résultats.
// - heure : "HH:MM" ; si vous laissez "", le site prend 20:30
// - domicile : true = à la Fouilleuse, false = à l'extérieur
// - gymnase et ville : servent au lien d'itinéraire (laissez "" à domicile)
// - score : sets des 5LOUPS d'abord ("3-1" = victoire 3 sets à 1) ;
//   laissez "" tant que le match n'est pas joué
// - note : petite précision facultative (ex. "gymnase à confirmer")
const HEURE_PAR_DEFAUT = "20:30";

const CALENDRIER = [
  { journee: 1,  date: "2026-10-13", heure: "20:30", adversaire: "Fontenay 2",         domicile: true,  gymnase: "", ville: "", score: "3-0", note: "" },
  { journee: 2,  date: "2026-11-04", heure: "21:00", adversaire: "Malakoff",           domicile: false, gymnase: "Gymnase Marcel Cerdan", ville: "Malakoff", score: "0-3", note: "" },
  { journee: 3,  date: "2026-11-10", heure: "20:30", adversaire: "Châtillon 4",        domicile: true,  gymnase: "", ville: "", score: "3-0", note: "" },
  { journee: 4,  date: "2026-11-17", heure: "20:30", adversaire: "Antony 4",           domicile: false, gymnase: "Gymnase Anne Frank", ville: "Antony", score: "0-3", note: "" },
  { journee: 5,  date: "2026-11-24", heure: "20:30", adversaire: "Châtillon 2",        domicile: true,  gymnase: "", ville: "", score: "3-0", note: "" },
  { journee: 7,  date: "2026-12-07", heure: "20:30", adversaire: "ACBB 4",             domicile: false, gymnase: "Gymnase Jacqueline Auriol", ville: "Boulogne-Billancourt", score: "3-1", note: "" },
  { journee: 8,  date: "2026-12-14", heure: "20:30", adversaire: "Clamart 4",          domicile: true,  gymnase: "Gymnase Verhaeren", ville: "", score: "1-3", note: "changement de gymnase" },
  { journee: 9,  date: "2027-01-11", heure: "20:30", adversaire: "Plessis-Robinson 4", domicile: false, gymnase: "Gymnase du Pierrier", ville: "Le Plessis-Robinson", score: "", note: "gymnase à confirmer" },
  { journee: 10, date: "2027-01-22", heure: "21:00", adversaire: "Fontenay 2",         domicile: false, gymnase: "Gymnase des Ormeaux", ville: "Fontenay-aux-Roses", score: "", note: "" },
  { journee: 11, date: "2027-01-26", heure: "20:30", adversaire: "Malakoff",           domicile: true,  gymnase: "", ville: "", score: "", note: "" },
  { journee: 12, date: "2027-02-01", heure: "21:00", adversaire: "Châtillon 4",        domicile: false, gymnase: "Gymnase George Sand", ville: "Châtillon", score: "", note: "" },
  { journee: 13, date: "2027-03-02", heure: "20:30", adversaire: "Antony 4",           domicile: true,  gymnase: "", ville: "", score: "", note: "" },
  { journee: 14, date: "2027-03-09", heure: "21:00", adversaire: "Châtillon 2",        domicile: false, gymnase: "Gymnase George Sand", ville: "Châtillon", score: "", note: "" },
  { journee: 16, date: "2027-03-23", heure: "20:30", adversaire: "ACBB 4",             domicile: true,  gymnase: "", ville: "", score: "", note: "" },
  { journee: 17, date: "2027-04-20", heure: "20:30", adversaire: "Clamart 4",          domicile: false, gymnase: "Gymnase du Fort", ville: "Clamart", score: "", note: "" },
  { journee: 18, date: "2027-04-27", heure: "20:30", adversaire: "Plessis-Robinson 4", domicile: true,  gymnase: "", ville: "", score: "", note: "" }
];


// ---------- CLASSEMENT ----------
// Mettez à jour "journee" et les points après chaque journée.
// L'ordre n'a pas d'importance : le site trie par points.
const CLASSEMENT = {
  poule: "Loisir Bronze B",
  journee: 8,
  equipes: [
    { nom: "Malakoff", points: 18 },
    { nom: "5LOUPS", points: 12 },
    { nom: "Clamart 4", points: 14 },
    { nom: "Antony 4", points: 14 },
    { nom: "ACBB 4", points: 11 },
    { nom: "Plessis-Robinson 4", points: 10 },
    { nom: "Châtillon 2", points: 13 },
    { nom: "Fontenay 2", points: 1 },
    { nom: "Châtillon 4", points: 0 }
  ]
};


// ---------- ÉVÉNEMENTS ----------
// Les événements passés disparaissent tout seuls.
// lien et bouton sont facultatifs (laissez "" pour ne pas afficher de bouton).
const EVENEMENTS = [
   {
    date: "2026-12-25",
    heure: "9:00",
    titre: "Joyeux Noël !",
    lieu: "",
    description: "Passez de bonnes fêtes avec vos proches.",
    lien: "",
    bouton: ""
  },
  {
    date: "2027-06-12",
    heure: "9:00",
    titre: "GreenVolley 2027",
    lieu: "Stade Taconni, Saint Cloud",
    description: "Tournoi de fin d'année. Volley sur pelouse. Samedi 4x4 mixte. Dimanche 3x3 masc/fem. Toutes et tous sont les bienvenus.",
    lien: "",
    bouton: ""
  },
];
