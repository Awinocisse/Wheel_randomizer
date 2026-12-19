const champOption = document.getElementById("option");
const boutonAdd = document.getElementById("btnadd");
const liste = document.getElementById("liste-options");

boutonAdd.addEventListener("click", () => {
    const texte = champOption.value;
    const nouvelleLigne = document.createElement("li");
    nouvelleLigne.textContent = texte;
    liste.appendChild(nouvelleLigne);
    const nouveauBtn = document.createElement("button");
    nouvelleLigne.appendChild(nouveauBtn);
    nouveauBtn.textContent = "Supprimer";
nouveauBtn.addEventListener("click", () => {
    nouvelleLigne.remove();
});
});
 
const boutonSpin = document.getElementById("btnspin");
boutonSpin.addEventListener ("click" , () => {

});