const champOption = document.getElementById("option");
const boutonAdd = document.getElementById("btnadd");
const liste = document.getElementById("liste-options");

boutonAdd.addEventListener("click", () => {
    const texte = champOption.value;
    const nouvelleLigne = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = texte;
    liste.appendChild(nouvelleLigne);
    nouvelleLigne.appendChild(span);
    champOption.value = "";
    if (texte.trim() === "") {
        alert("Veuillez entrer une option valide.");
        liste.removeChild(nouvelleLigne);
        return;
    };
    const Btnsup = document.createElement("button");
    nouvelleLigne.appendChild(Btnsup);
    Btnsup.textContent = "Supprimer";
Btnsup.addEventListener("click", () => {
    nouvelleLigne.remove();
});
});
 
const boutonSpin = document.getElementById("btnspin");
boutonSpin.addEventListener ("click" , () => {
const select = liste.querySelectorAll("li");
select.textContent = texte;


});