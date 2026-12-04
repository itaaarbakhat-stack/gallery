/* Nommez ce fichier externe gallery.js */

function upDate(previewPic) {
  // 1. Vérifier que l'événement se déclenche
  console.log("Événement déclenché !");

  // 2. Afficher les informations de previewPic (alt et src)
  console.log("Texte alternatif (alt) :", previewPic.alt);
  console.log("Source de l'image (src) :", previewPic.src);

  // Sélectionner la div principale avec l'id "image"
  let imageDiv = document.getElementById("image");

  // 3. Modifier le texte de l'élément avec le texte alt de l'image survolée
  imageDiv.innerHTML = previewPic.alt;

  // 4. Modifier l'image d'arrière-plan avec la source de l'image survolée
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  // Sélectionner la div principale avec l'id "image"
  let imageDiv = document.getElementById("image");

  // 1. Remettre l'image d'arrière-plan à sa valeur d'origine (vide)
  imageDiv.style.backgroundImage = "url('')";

  // 2. Remettre le texte d'origine
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
