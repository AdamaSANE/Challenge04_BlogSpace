// Tableau pour stocker tous les articles de blog
let postsArray = [];

// Récupération des éléments du DOM
const titleInput = document.getElementById("post-title"); // Champ de saisie du titre
const bodyInput = document.getElementById("post-body"); // Champ de saisie du corps de l'article
const form = document.getElementById("new-post"); // Formulaire d'ajout d'article

// Fonction pour afficher tous les articles sur la page
function renderPosts() {
  let html = "";
  // Parcours de tous les articles dans le tableau
  for (let post of postsArray) {
    // Construction du HTML pour chaque article
    html += `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <hr />
        `;
  }
  // Injection du HTML dans la section d'affichage des articles
  document.getElementById("blog-list").innerHTML = html;
}

// Récupération des articles depuis l'API au chargement de la page
fetch("https://apis.scrimba.com/jsonplaceholder/posts")
  .then((res) => res.json()) // Conversion de la réponse en JSON
  .then((data) => {
    // Récupération des 5 premiers articles seulement
    postsArray = data.slice(0, 5);
    // Affichage des articles récupérés
    renderPosts();
  });

// Écouteur d'événement pour la soumission du formulaire
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Empêche le rechargement de la page

  // Récupération des valeurs saisies dans le formulaire
  const postTitle = titleInput.value;
  const postBody = bodyInput.value;

  // Création de l'objet data à envoyer à l'API
  const data = {
    title: postTitle,
    body: postBody,
  };

  // Configuration de la requête POST
  const options = {
    method: "POST",
    body: JSON.stringify(data), // Conversion de l'objet en chaîne JSON
    headers: {
      "Content-Type": "application/json", // Indication du type de contenu
    },
  };

  // Envoi du nouvel article à l'API
  fetch("https://apis.scrimba.com/jsonplaceholder/posts", options)
    .then((res) => res.json()) // Conversion de la réponse en JSON
    .then((post) => {
      // Ajout du nouvel article au début du tableau
      postsArray.unshift(post);
      // Rafraîchissement de l'affichage
      renderPosts();
      // Réinitialisation des champs du formulaire
      titleInput.value = "";
      bodyInput.value = "";
      // Alternative : form.reset()
    });
});
