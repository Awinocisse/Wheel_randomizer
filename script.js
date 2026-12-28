const champOption = document.getElementById("option");
const boutonAdd = document.getElementById("btnadd");
const liste = document.getElementById("liste-options");

boutonAdd.addEventListener("click", () => {
    const texte = champOption.value.trim();
    const nouvelleLigne = document.createElement("li");
    const span = document.createElement("span");
    if (texte === "") {
        alert("Veuillez entrer une option valide.");
        return;
    }
    span.textContent = texte;
    liste.appendChild(nouvelleLigne);
    nouvelleLigne.appendChild(span);
    champOption.value = "";
    const Btnsup = document.createElement("button");
    nouvelleLigne.appendChild(Btnsup);
    Btnsup.textContent = "Supprimer";
Btnsup.addEventListener("click", () => {
    nouvelleLigne.remove();
});
});
 
const boutonSpin = document.getElementById("btnspin");
boutonSpin.addEventListener ("click" , () => {
const select = liste.querySelectorAll("span");
if (select.length === 0) {
    alert("Veuillez ajouter au moins une option avant de tourner la roue.");
    return;
}
const randomIndex = Math.floor(Math.random() * select.length);
const selectedOption = select[randomIndex];
alert(`L'option sélectionnée est : ${selectedOption.textContent}`);
});