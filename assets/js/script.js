const oCanvasHTML = document.getElementById("monCanvas");
const oContexte = oCanvasHTML.getContext("2d");
const nLargeurCanvas = oCanvasHTML.width;
const nHauteurCanvas = oCanvasHTML.height;

const nLargeurJeu = oCanvasHTML.width + 50;
const nHauteurJeu = oCanvasHTML.height + 130;

let sTitre = "Trouvez toutes les paires!";
let etatJeu = "intro"; // intro, jeu, fin
// =============================================================================
// OBJECT
// =============================================================================

let oCarte = {
  x: 175,
  y: 150,
  width: 150,
  height: 150,
};

let oIntroButton1 = {
  x: 350,
  y: 600,
  width: 1730,
  height: 310,
};

let oIntroButton1A = {
  x: 350,
  y: 600,
  width: 1730,
  height: 310,
};

// =============================================================================
//
// =============================================================================

let listePositionCards2 = [];
// let oCarte.x = 175;
// let oCarte.y = 150;

// let oCarte.width = 150;
// let oCarte.height = 150;

let bPlaceCardsRow = 0;
let bPlaceCardsColumn = 0;

// let nPositionCardIntro1 = 0;
// let nPositionCardIntro1D = 0;
// let nPositionCardIntro1G = 0;

// =============================================================================
// IMAGES
// =============================================================================

let oImageBGJeu = new Image();
// oImageBGJeu.opacity = 0.5;
oImageBGJeu.src = "./assets/images/fond.jpg";

let oImageBGIntro = new Image();
oImageBGIntro.src = "./assets/images/intro-bg.jpg";

let oImageBackCard = new Image();
oImageBackCard.src = "./assets/images/PokéTIM-EE Card.webp";

let oImageBean = new Image();
oImageBean.src = "./assets/images/Bean-EE no background.webp";

let oImageIntroButton1 = new Image();
// oImageIntroButton1.src = "./assets/images/Button-Cliquez_pour_commencer.webp/";
oImageIntroButton1.src = "./assets/images/Button-Cliquez_pour_commencer.webp";

let oImageIntroButton1A = new Image();
oImageIntroButton1A.src = "./assets/images/Button-Cliquez_pour_commencer-Back_Image.webp";

// =============================================================================
// AUDIO
// =============================================================================

let oAudioBG = new Audio();
oAudioBG.src = "./assets/audio/the_mountain-calm-lofi-587574.mp3";
oAudioBG.loop = true;
oAudioBG.volume = 0.5;

let oAudioLose = new Audio();
oAudioLose.src = "./assets/audio/lose.mp3";

let oAudioWin = new Audio();
oAudioWin.src = "./assets/audio/win.mp3";

let oAudioFlipCard = new Audio();
oAudioFlipCard.src = "./assets/audio/flipcard.mp3";

// =============================================================================
//
// =============================================================================

let minuterieJeu; // Temps restant pour le joueur
let minuteriePlayer;
let attentePaires; // Temps d'attente avant de faire apparaître une nouvelle pièce
let nNombrePaires; // Nombre de paires collectées par le joueur

// =============================================================================
//
// =============================================================================

function init() {
  reinitialiser();
  setInterval(boucleJeu, 1000 / 60);
  oCanvasHTML.addEventListener("click", clicCanvas);
}

function reinitialiser() {
  minuterieJeu = 0;
  minuteriePlayer = 0;
  // attentePaires = 0;
  nNombrePaires = 0;
  nNombreErreuresPaires = 0;
  oAudioBG.currentTime = 0;
}

function boucleJeu() {
  //oContexte.clearRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  // console.log(etatJeu);

  if (etatJeu == "intro") {
    afficherIntro();
  } else if (etatJeu == "tuto") {
    afficherTuto();
  } else if (etatJeu == "jeu") {
    afficherJeu();
  } else if (etatJeu == "fin") {
    afficherFin();
  } else {
    console.error("Erreur: état du jeu inconnu");
  }

}

function clicCanvas(evenement) {
  let positionXCurseur = evenement.clientX;
  let positionYCurseur = evenement.clientY;

  if (etatJeu == "intro") {
    etatJeu = "tuto";
  } else if (etatJeu == "tuto") {
    etatJeu = "jeu";
    oAudioBG.play();
    initJeu();
  } else if (etatJeu == "jeu") {
    detectCarte(positionXCurseur, positionYCurseur);
  } else if (etatJeu == "fin") {
    reinitialiser();
    etatJeu = "intro";
  }
}

function verifierCard(positionXCurseur, positionYCurseur) {
  let bCollision = verifierCollisions(positionXCurseur, positionYCurseur, oCarte.x, oCarte.y, oCarte.width, oCarte.height);
  if (bCollision === true) {
    dessinerImage();
    nNombrePaires++;

    oAudioFlipCard.play();
  }
}

function dessinerTemps() {
  oContexte.font = "25px Pacifico";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "left";
  oContexte.fillText("Temps: " + Math.floor(minuterieJeu), 25, 50);
}

function dessinerScore() {
  oContexte.font = "25px Pacifico";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "right";
  oContexte.fillText("Score: " + nNombrePaires, nLargeurCanvas - 25, 50);
}
function dessinerTitre() {
  oContexte.font = "50px Pacifico";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "center";
  oContexte.fillText("Match the TIM-EE! ", nLargeurCanvas - 650, 70);
}
// function dessinerImageBack() {
//   oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);
// }
function dessinerImage() {
  oContexte.drawImage(oImageBean, oCarte.x, oCarte.y);
}

function verifierCollisions(positionXCurseur, positionYCurseur, x, y, width, height) {
  // oContexte.fillStyle = "#fff"
  // oContexte.fillRect(x, y, width, height)
  // debugger
  if (positionXCurseur >= x && positionXCurseur <= x + width && positionYCurseur >= y && positionYCurseur <= y + height) {
    // console.log("true");
    return true;
  } else {
    // console.log("false");
    return false;
  }
}

// console.log(verifierCollisions);

window.addEventListener("load", init);
