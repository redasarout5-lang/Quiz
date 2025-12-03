

let questions = ["qui est le roi des animaux", "quel est l'animal le plus rapide"]
let reponse=["lion", "guepard"];


for (let i = 0;i < questions.length;i++){
    let reponseUtilisateur = prompt (questions[i]);
    if (reponseUtilisateur === reponse[i]) {
        alert("bravo");
    } else {
        alert("Loupé!");
    }
}
