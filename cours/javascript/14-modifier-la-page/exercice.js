// Informations sur un joueur de l'équipe Silent Vipers
const pseudoJoueur = "Serpent";
const posteJoueur = "Duelliste";
const scoreSaison = 6140;

document.querySelector("#nom-joueur").textContent = pseudoJoueur;
document.querySelector("#statut-joueur").textContent = posteJoueur;
document.querySelector("#nom-joueur").classList.toggle("score-eleve", scoreSaison > 5000)
console.log(document.querySelector("#nom-joueur").outerHTML)
