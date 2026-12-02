// Effectif de l'équipe Blue Horizon
const joueurs = [
    { pseudo: "Maple", poste: "Support", scoreSaison: 2510 },
    { pseudo: "Quill", poste: "Initiateur", scoreSaison: 1870 },
    { pseudo: "Frostbyte", poste: "Duelliste", scoreSaison: 3620 },
];

const corpsTableau = document.getElementById("corps-tableau");

for (const joueur of joueurs) {
    const ligne = document.createElement("tr");

    const celluleePseudo = document.createElement("td");
    celluleePseudo.textContent = joueur.pseudo;

    const cellulePoste = document.createElement("td");
    cellulePoste.textContent = joueur.poste;

    const celluleScore = document.createElement("td");
    celluleScore.textContent = joueur.scoreSaison;

    ligne.append(celluleePseudo, cellulePoste, celluleScore);
    corpsTableau.appendChild(ligne);
}
