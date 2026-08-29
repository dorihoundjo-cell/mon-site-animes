const champ  = document.querySelector("#champ");
const bouton  = document.querySelector("#chercher");
const grille   = document.querySelector("#resultats");

// async =cette fonction va attendre une réponse d'internet 
async function chercheur () {
    const question = champ.value;
    if (question === "")return;

    grille.innerHTML "<p>Recherche en cours...</p>";

     const adresse =
    "https://kitsu.app/api/edge/anime?page[limit]=12&filter[text]=" +
    encodeURIComponent(question);

  const reponse = await fetch(adresse);   // await = attends la réponse
  const donnees = await reponse.json();   // puis transforme-la en objet

  grille.innerHTML = "";

  if (donnees.data.length === 0) {
    grille.innerHTML = "<p>Aucun anime trouvé. Vérifie l'orthographe.</p>";
    return;
  }

  for (const anime of donnees.data) {
    afficher(<button data-ajouter="${anime.id}">+ Ma liste</button>);
  }
}

function afficher(anime) {
  // toutes les infos utiles sont rangées dans "attributes"
  const infos = anime.attributes;
  const titre = infos.canonicalTitle;
  const poster = infos.posterImage.medium;

  // averageRating est une note sur 100, on la ramène sur 10
  const note = infos.averageRating
    ? (infos.averageRating / 10).toFixed(1)
    : "?";

  const carte = document.createElement("div");
  carte.className = "carte";
  carte.innerHTML = `
    <img src="${poster}" alt="Poster de ${titre}">
    <h2>${titre}</h2>
    <p>Note : ${note}/10</p>
  `;
  grille.appendChild(carte);
}

bouton.addEventListener("click", chercher);
champ.addEventListener("keydown", function (e) {
  if (e.key === "Enter") chercher();
});

  const zoneListe = document.querySelector("#maliste");
  
// On relit ce qui avait été sauvegardé la dernière fois
let maliste = JSON.parse (localStorage.get Item("maliste"))|| "[]";

function sauvegarder() {
    localStorage.setItem("maliste", JSON.stringify(malite));
    dessinerListe();
    }
    function dessinerListe () {
        zoneliste.innerHTML="";
        for (const anime of maliste) {
            const carte =document .createElement("div");
            carte.className = "carte";
    carte.innerHTML = `
      <img src="${anime.image}" alt="Poster de ${anime.titre}">
      <h2>${anime.titre}</h2>
      <button data-retirer="${anime.id}">Retirer</button>
    `;
    zoneListe.appendChild(carte);
  }
}

dessinerListe(); // au chargement de la page

document.addEventListener("click", function () {
  const idAjout = e.target.dataset.ajouter;
  const idRetrait = 

  if (idAjout) {
    const carte = e.target.closest(".carte");
    const deja = maListe.some((a) => a.id === idAjout);
    if (!deja) {
      maListe.push({
        id: idAjout,
        titre: carte.querySelector("h2").textContent,
        image: carte.querySelector("img").src,
      });
      sauvegarder();
    }
  }

  if (idRetrait) {
    maListe = maListe.filter((a) => a.id !== idRetrait);
    sauvegarder();
  }
});