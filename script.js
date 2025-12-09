/*let recette={
  nom:"poulet rôti au thym et à l'ail",
  difficulte: "Facile",
  tempPreparation: "15 min",
  tempCuisson: "1h 15 min",
  nbrPortions: 6,
  ingredients : ["huile d'olive","beurre fondu","feuilles de thym","sel","poivre","ail"]
}

console.log(
    `
    ${recette.nom }
     difficulte: ${recette.Difficulte}
    tempPreparation: ${recette.tempCuisson}
    tempCuisson: ${recette.tempCuisson}
    nbrPortions: ${recette.nbrPortions}
    ingredients : 

    `
)

recette.ingredients.forEach (ingredients =>{
    console.log(`- ${ingredients}`)
});

/*
recette.forEach(r => {
    `
    ${recette.nom }
     difficulte: ${recette.Difficulte}
    tempPreparation: ${recette.tempCuisson}
    tempCuisson: ${recette.tempCuisson}
    nbrPortions: ${recette.nbrPortions}
    ingredients: 
    `
});







let boissons = [
  {
    nom: "Coca",
    prix: 1.50,
    disponible: true,
  },
  {
    nom: "Café",
    prix: 0.90,
    disponible: true,
  },
  {
    nom: "Thé",
    prix: 0.50,
    disponible: false,
  },
  {
    nom: "Jus d'orange",
    prix: 1,
    disponible: true,
  },
  {
    nom: "Matcha",
    prix: 1.30,
    disponible: false,
  }
]

// Je prend les boissons une par une 
// Si la boisson est disponible je la range dans une variable dispo//
//sinon je la range dans une variable pas dispo//

// on affiche les variables dispo et pas dispo//

let dispo = []

boissons.forEach(boisson => {
    if (boisson.disponible=== true){
        dispo.push(boisson)
        console.log(dispo)

    }
});

let dispon = []

boissons.forEach(boisson => {
    if (boisson.disponible=== false){
        dispon.push(boisson)
        console.log(dispon)

    }
});

console.log ("boissons dispo :")
dispo.forEach(boisson => {
    console.log(`-${boisson.nom} : ${boisson.prix}€`)
});



console.log ("boissons indisponible :")
dispon.forEach(boisson => {
    console.log(`-${boisson.nom} : ${boisson.prix}€`)
});


let boissonDistributeur = [
  {
    nom: "Coca",
    prix: 1.50,
    disponible: true,
  },
  {
    nom: "Café",
    prix: 0.90,
    disponible: true,
  },
  {
    nom: "Thé",
    prix: 0.50,
    disponible: false,
  },
  {
    nom: "Jus d'orange",
    prix: 1,
    disponible: true,
  },
  {
    nom: "Matcha",
    prix: 1.30,
    disponible: false,
  }
]

let proposeBoisson = "Quelle boisson choisissez-vous ?\n";

boissonDistributeur.forEach(boisson, i) => {
    let etat = boisson.disponible ? "Disponible"
}*/

let eleves = [
  {
    image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  }, {
    image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  }
]





let recettes = [
  {
    nom: "poulet rôti au thym et à l'ail",
    difficulte: "Facile",
    tempPreparation: "15 min",
    tempCuisson: "1h 15 min",
    nbrPortions: 6,
    ingredients: ["huile d'olive","beurre fondu","feuilles de thym","sel","poivre","ail"]
  },
  {
    nom: "spaghetti à la bolognaise",
    difficulte: "Moyenne",
    tempPreparation: "20 min",
    tempCuisson: "40 min",
    nbrPortions: 4,
    ingredients: ["spaghetti","viande hachée","oignon","carotte","tomate concassée","ail","huile d'olive","sel","poivre"]
  },
  {
    nom: "salade César",
    difficulte: "Facile",
    tempPreparation: "15 min",
    tempCuisson: "0 min",
    nbrPortions: 2,
    ingredients: ["laitue romaine","croûtons","parmesan râpé","filet de poulet","sauce César","sel","poivre"]
  }
];




/*eleves.forEach(eleve => {

 document.getElementById("section1").innerHTML+= 
 `

 <div class="card">
 <img src="${eleve.image}">
    <h2> ${eleve.nom}</h2>
    <p> ${eleve.age}</p>   
    <p> ${eleve.ville}
    </div>
    `
});
 

recettes.forEach(recettes => {
 document.getElementById("section2").innerHTML+= 
 `

 <div class="card">
 <h1> ${recettes.nom}</h1>
    <h2> ${recettes.difficulte}</h2>
    <p> ${recettes.tempCuisson}</p>   
    <p> ${recettes.nbrPortions}</p>
    </div>
    `
});

recettes.forEach(recettes => {
    
    let liste=""
    recettes.ingredients.forEach(ingredients => {
        
    
    liste+=`<li>${ingredients}</li>`
  
  });
  `
  <ul>
  ${liste}
  </ul>
  `
});*/

function ajouteUnediv(){
    document.getElementById("generateurSection").innerHTML+="<div class=`carre`>"

}
document.getElementById("generateur").addEventListener("click",ajouteUnediv)