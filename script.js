const champOption = document.getElementById("option");
const btnadd = document.getElementById("btnadd");
const liste = document.getElementById("liste-options");
const boutonSpin = document.getElementById("btnspin");

function addOption() {
    const texte = champOption.value.trim();
    if (texte === "") {
        alert("Veuillez entrer une option valide.");
        return;
    }
    const nouvelleLigne = document.createElement("li");
    const span = document.createElement("span");
    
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

}

btnadd.addEventListener("click", addOption );
champOption.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                addOption();
            }

});

boutonSpin.addEventListener ("click" , () => {
const select = liste.querySelectorAll("span");
if (select.length < 2) {
    alert("Veuillez ajouter au moins deux options avant de tourner la roue.");
    return;
}
const randomIndex = Math.floor(Math.random() * select.length);
const selectedOption = select[randomIndex];
alert(`L'option sélectionnée est : ${selectedOption.textContent}`);
});