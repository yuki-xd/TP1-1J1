const oCanvasHTML = document.getElementById("monCanvas");
const oContexte = oCanvasHTML.getContext("2d");
const nLargeurCanvas = oCanvasHTML.width;
const nHauteurCanvas = oCanvasHTML.height;

const nLargeurJeu = oCanvasHTML.width + 50;
const nHauteurJeu = oCanvasHTML.height + 130;

let sTitre = "Trouvez toutes les paires!";
let etatJeu = "intro"; // intro, tuto, jeu, fin

// =============================================================================
// OBJECT
// =============================================================================

let oCarte = {
  x: 175,
  y: 150,
  width: 150,
  height: 150,
};

// let oIntroButton1 = {
//   x: 350,
//   y: 700,
//   width: 600,
//   height: 108,
// };

// let oIntroButton1A = {
//   x: 350,
//   y: 700,
//   width: 600,
//   height: 108,
// };

let oIntroLogo = {
  x: 275,
  y: 80,
  width: 750,
  height: 565,
};

let oIntroLogoEarL = {
  x: 275,
  y: 70,
  width: 750,
  height: 565,
};

let oIntroLogoEarR = {
  x: 275,
  y: 70,
  width: 750,
  height: 565,
};

let oCredit = {
  x: 225,
  y: 40,
  width: 880,
  height: 830,
};

// let oIntroLogoFace1 = {
//   x: 800,
//   y: 240,
//   width: 130,
//   height: 85,
// };

// let oIntroLogoFace2 = {
//   x: nLargeurCanvas / 4,
//   y: nHauteurCanvas / 6,
//   width: 364,
//   height: 239,
// };
// =============================================================================
//
// =============================================================================

let aListePositionCards2 = [];
// let oCarte.x = 175;
// let oCarte.y = 150;

// let oCarte.width = 150;
// let oCarte.height = 150;

let bPlaceCardsRow = 0;
let bPlaceCardsColumn = 0;

// let nPositionCardIntro1 = 0;
// let nPositionCardIntro1D = 0;
// let nPositionCardIntro1G = 0;

let nRandomText = Math.floor(Math.random() * 8 + 1);
// =============================================================================
// IMAGES
// =============================================================================

let oImageBGJeu = new Image();
// oImageBGJeu.opacity = 0.5;
oImageBGJeu.src = "./assets/images/Background_JEU.jpg";

// oImageBGJeu.src = "./assets/images/fond.jpg";

let oImageBGJeuScore = new Image();
oImageBGJeuScore.src = "./assets/images/Background_JEU_SCORE.jpg";

let oImageBGIntro = new Image();
oImageBGIntro.src = "./assets/images/intro-bg.jpg";

let oImageLogo = new Image();
oImageLogo.src = "./assets/images/Match_the_TIM-EE!_logo.webp";

let oImageLogo2 = new Image();
oImageLogo2.src = "./assets/images/Match_the_TIM-EE!_logo2.webp";

let oImageLogoEarL = new Image();
oImageLogoEarL.src = "./assets/images/Match_the_TIM-EE!_logo_EAR_L.webp";

let oImageLogoEarR = new Image();
oImageLogoEarR.src = "./assets/images/Match_the_TIM-EE!_logo_EAR_R.webp";

let oImageLogoJeu = new Image();
oImageLogoJeu.src = "./assets/images/Match_the_TIM-EE!_logo.svg";

// let oImageLogoFace2 = new Image();
// oImageLogoFace2.src = "./assets/images/Match_the_TIM-EE!_logo2.webp";

// -----------------------------------------------------------------------------
// FUNNY TEXTS INTRO
// -----------------------------------------------------------------------------
let oImageBinary = new Image();
oImageBinary.src = "./assets/images/Intro_Texte_Binary.webp";
let oImageBinary2 = new Image();
oImageBinary2.src = "./assets/images/Intro_Texte_Binary2.webp";
let oImageGambling = new Image();
oImageGambling.src = "./assets/images/Intro_Texte_gambling.webp";
let oImageHey = new Image();
oImageHey.src = "./assets/images/Intro_Texte_Hey!.webp";
let oImageMention = new Image();
oImageMention.src = "./assets/images/Intro_Texte_Mention.webp";
let oImageSOGEESPY = new Image();
oImageSOGEESPY.src = "./assets/images/Intro_Texte_SOGEE-SPY.webp";
let oImageUmmm = new Image();
oImageUmmm.src = "./assets/images/Intro_Texte_Ummmmmmm.webp";
let oImageVtuber = new Image();
oImageVtuber.src = "./assets/images/Intro_Texte_Vtuberr.webp";

// -----------------------------------------------------------------------------
// BUTTON
// -----------------------------------------------------------------------------

// let oImageIntroButton1 = new Image();
// oImageIntroButton1.src = "./assets/images/Button-Cliquez_pour_commencer.svg";

let oImageButtonIntroHover = new Image();
oImageButtonIntroHover.src =
  "./assets/images/Button-Cliquez_pour_commencer1_hover.svg";
let oImageButtonIntro = {
  image: new Image(),
  src: "./assets/images/Button-Cliquez_pour_commencer1.svg",
  srcHover: "./assets/images/Button-Cliquez_pour_commencer1_hover.svg",
  x: 350,
  y: 700,
  width: 474,
  height: 108,
};
// oImageButtonIntro.image.src = oImageButtonIntro.srcHover;
oImageButtonIntro.image.src = oImageButtonIntro.src;

let oImageButtonCreditHover = new Image();
oImageButtonCreditHover.src = "./assets/images/Button-Crédit_hover.svg";
let oImageButtonCredit = {
  image: new Image(),
  src: "./assets/images/Button-Crédit.svg",
  srcHover: "./assets/images/Button-Crédit_hover.svg",
  x: 840,
  y: 700,
  width: 108,
  height: 108,
};
oImageButtonCredit.image.src = oImageButtonCredit.src;

let oImageButtonRestartHover = new Image();
oImageButtonRestartHover.src = "./assets/images/Button-carré-restart_hover.svg";

let oImageButtonRestart = {
  image: new Image(),
  src: "./assets/images/Button-carré-restart.svg",
  srcHover: "./assets/images/Button-carré-restart_hover.svg",
  x: 1125,
  y: 50,
  width: 100,
  height: 100,
};
// oImageButtonAfficherCredit.image.src = oImageButtonAfficherCredit.srcHover;
oImageButtonRestart.image.src = oImageButtonRestart.src;

let oImageButtonAfficherCreditHover = new Image();
oImageButtonAfficherCreditHover.src = "./assets/images/Button-Carré_hover.svg";
let oImageButtonAfficherCredit = {
  image: new Image(),
  src: "./assets/images/Button-Carré.svg",
  srcHover: "./assets/images/Button-Carré_hover.svg",
  x: 1000,
  y: 30,
  width: 100,
  height: 100,
};
// oImageButtonAfficherCredit.image.src = oImageButtonAfficherCredit.srcHover;
oImageButtonAfficherCredit.image.src = oImageButtonAfficherCredit.src;

let oImageLogoTexte = {
  image: new Image(),
  src: "./assets/images/Match_the_TIM-EE!_logoTEXTE.webp",
  x: 520,
  y: 16,
  width: 260,
  height: 123.5,
};
oImageLogoTexte.image.src = oImageLogoTexte.src;
// oImageButtonCredit.image.src = oImageButtonCredit.src;
// -----------------------------------------------------------------------------
// TEXTE
// -----------------------------------------------------------------------------

// let oImageITextFR = new Image();
// oImageITextFR.src = "./assets/images/Text_Cliquez_pour_commencer.webp";

// let oImageITextEN = new Image();
// oImageITextEN.src = "./assets/images/Text_Click_to_start.webp";

// -----------------------------------------------------------------------------
// CARDS
// -----------------------------------------------------------------------------

let oImageBackCard = new Image();
oImageBackCard.src = "./assets/images/PokéTIM-EE Card.webp";

// let oImageTimEEBean = new Image();
// oImageTimEEBean.src = "./assets/images/Bean_TIM-EE no background.webp";

// let oImageTimEECam = new Image();
// oImageTimEECam.src = "./assets/images/cam_TIM-EE.webp";

// let oImageTimEECool = new Image();
// oImageTimEECool.src = "./assets/images/cool_TIM-EE.webp";

// let oImageTimEECrochet = new Image();
// oImageTimEECrochet.src = "./assets/images/crochet-sticker_TIM-EE.webp";

// let oImageTimEEGlasses = new Image();
// oImageTimEEGlasses.src = "./assets/images/glasses_TIM-EE.webp";

// let oImageTimEEHappy = new Image();
// oImageTimEEHappy.src = "./assets/images/happy_TIM-EE.webp";

// let oImageTimEEHappyBug = new Image();
// oImageTimEEHappyBug.src = "./assets/images/happy-bug_TIM-EE.webp";

// let oImageTimEEMoney = new Image();
// oImageTimEEMoney.src = "./assets/images/money_TIM-EE.webp";

// let oImageTimEEPixel = new Image();
// oImageTimEEPixel.src = "./assets/images/Pixel_TIM-EE.png";

// let oImageTimEESage = new Image();
// oImageTimEESage.src = "./assets/images/sadge_TIM-EE.webp";

// let oImageTimEETadah = new Image();
// oImageTimEETadah.src = "./assets/images/tadah_TIM-EE.webp";

// let oImageTimEETadahBug = new Image();
// oImageTimEETadahBug.src = "./assets/images/tadah-bug_TIM-EE.webp";

// let oImageTimEEVideo = new Image();
// oImageTimEEVideo.src = "./assets/images/TIM-EE VID-EE-O no background.webp";

// let oImageTimEEArson = new Image();
// oImageTimEEArson.src = "./assets/images/TIM-EEarson.webp";

let oImageCredit = new Image();
oImageCredit.src = "./assets/images/Crédit.webp";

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

let essaiesPaires;
// let nAttemps;
// let attentePaires; // Temps d'attente
// let nNombrePaires; // Nombre de paires collectées par le joueur

// =============================================================================
//
// =============================================================================

function init() {
  reinitialiser();
  setInterval(boucleJeu, 1000 / 60);
  oCanvasHTML.addEventListener("click", clicCanvas);
  oCanvasHTML.addEventListener("mousemove", mouseMove);
}

function reinitialiser() {
  essaiesPaires = 0;
  minuteriePlayer = 0;
  attentePaires = 0;
  nNombrePaires = 0;
  nNombreErreuresPaires = 0;
  oAudioBG.currentTime = 0;
}

function restart() {
  debugger;
  // oContexte.clearRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);

  essaiesPaires = 0;
  minuteriePlayer = 0;
  attentePaires = 0;
  nNombrePaires = 0;
  nNombreErreuresPaires = 0;
  oAudioBG.currentTime = 0;

  aListePositionCards2 = [];

  let aListeCardsBase = [
    {
      name: "bean",
      image: new Image(),
      src: "./assets/images/Bean_TIM-EE no background.webp",
    },
    {
      name: "bean",
      image: new Image(),
      src: "./assets/images/Bean_TIM-EE no background.webp",
    },

    { name: "cam", image: new Image(), src: "./assets/images/cam_TIM-EE.webp" },
    { name: "cam", image: new Image(), src: "./assets/images/cam_TIM-EE.webp" },

    {
      name: "cool",
      image: new Image(),
      src: "./assets/images/cool_TIM-EE.webp",
    },
    {
      name: "cool",
      image: new Image(),
      src: "./assets/images/cool_TIM-EE.webp",
    },

    {
      name: "crochet",
      image: new Image(),
      src: "./assets/images/crochet-sticker_TIM-EE.webp",
    },
    {
      name: "crochet",
      image: new Image(),
      src: "./assets/images/crochet-sticker_TIM-EE.webp",
    },

    {
      name: "glasses",
      image: new Image(),
      src: "./assets/images/glasses_TIM-EE.webp",
    },
    {
      name: "glasses",
      image: new Image(),
      src: "./assets/images/glasses_TIM-EE.webp",
    },

    {
      name: "happy",
      image: new Image(),
      src: "./assets/images/happy_TIM-EE.webp",
    },
    {
      name: "happy",
      image: new Image(),
      src: "./assets/images/happy_TIM-EE.webp",
    },

    {
      name: "money",
      image: new Image(),
      src: "./assets/images/money_TIM-EE.webp",
    },
    {
      name: "money",
      image: new Image(),
      src: "./assets/images/money_TIM-EE.webp",
    },

    {
      name: "sadge",
      image: new Image(),
      src: "./assets/images/sadge_TIM-EE.webp",
    },
    {
      name: "sadge",
      image: new Image(),
      src: "./assets/images/sadge_TIM-EE.webp",
    },

    {
      name: "tadah",
      image: new Image(),
      src: "./assets/images/tadah_TIM-EE.webp",
    },
    {
      name: "tadah",
      image: new Image(),
      src: "./assets/images/tadah_TIM-EE.webp",
    },

    {
      name: "vid",
      image: new Image(),
      src: "./assets/images/TIM-EE VID-EE-O no background.webp",
    },
    {
      name: "vid",
      image: new Image(),
      src: "./assets/images/TIM-EE VID-EE-O no background.webp",
    },

    {
      name: "arson",
      image: new Image(),
      src: "./assets/images/TIM-EEarson.webp",
    },
    {
      name: "arson",
      image: new Image(),
      src: "./assets/images/TIM-EEarson.webp",
    },

    {
      name: "tadah-bug",
      image: new Image(),
      src: "./assets/images/tadah-bug_TIM-EE.webp",
    },
    {
      name: "tadah-bug",
      image: new Image(),
      src: "./assets/images/tadah-bug_TIM-EE.webp",
    },
  ];

  // for (let i = 0; i < aListeCardsBase.length; i++) {
  //   aListeCardsBase[i].image.src = aListeCardsBase[i].src;
  //   // console.log(aListeCardsBase[i].image);
  // }
  // console.log(aListePositionCards2);
  for (let i = 0; i < aListeCardsBase.length; i++) {
    aListeCardsBase[i].image.src = aListeCardsBase[i].src;
    // console.log(aListeCardsBase[i].image);
  }
  // console.log(aListeCardsBase);
  aListeCards = aListeCardsBase;
  // console.log(aListeCards);

  // turnBackCards();
  CarteRandom();

  // let aListeCardsTurn = [];

  // init();
}

function boucleJeu() {
  //oContexte.clearRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  // console.log(etatJeu);

  if (etatJeu == "intro") {
    afficherIntro();
  } else if (etatJeu == "credit") {
    afficherCredit();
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
  let positionXCurseur = evenement.offsetX;
  let positionYCurseur = evenement.offsetY;

  // =============================================================================
  // QUAND ÉTAT JEU = INTRO
  // =============================================================================
  if (etatJeu == "intro") {
    // -------------------------------------------------------------------------
    // SI COLLISION AVEC CLIQUEZ POUR COMMENCER --> JEU
    // -------------------------------------------------------------------------
    if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonIntro.x,
        oImageButtonIntro.y,
        oImageButtonIntro.width,
        oImageButtonIntro.height,
      ) == true
    ) {
      etatJeu = "jeu";
      oAudioBG.play();
      initJeu();
    }
    // -------------------------------------------------------------------------
    // SI COLLISION AVEC BOUTTON CRÉDIT --> CRÉDIT
    // -------------------------------------------------------------------------
    else if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonCredit.x,
        oImageButtonCredit.y,
        oImageButtonCredit.width,
        oImageButtonCredit.height,
      ) == true
    ) {
      etatJeu = "credit";
      bCreditXButtonOver = false;
    }
  }
  // ---------------------------------------------------------------------------
  // =============================================================================
  //QUAND ÉTAT JEU = CRÉDIT --> INTRO
  // =============================================================================
  else if (etatJeu == "credit") {
    if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonAfficherCredit.x,
        oImageButtonAfficherCredit.y,
        oImageButtonAfficherCredit.width,
        oImageButtonAfficherCredit.height,
      ) == true
    ) {
      etatJeu = "intro";
      bCreditButtonOver = false;
    }
  }
  // ===========================================================================
  // QUAND ÉTAT JEU = TUTO --> JEU
  // ===========================================================================
  // else if (etatJeu == "tuto") {
  //   etatJeu = "jeu";
  //   oAudioBG.play();
  //   initJeu();
  // }
  // ===========================================================================
  // QUAND ÉTAT JEU = JEU
  // ===========================================================================
  else if (etatJeu == "jeu") {
    detectCarte(positionXCurseur, positionYCurseur);

    // ===========================================================================
    // QUAND ÉTAT JEU = JEU ++ RESTART CLICK --> RESTART JEU
    // ===========================================================================
    if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == true
    ) {
      bRestartButtonOver = false;
      // restart();
      // etatJeu = "jeu";
      // // aListeCards = [];

      // initJeu();
      // // restartCards();
      // afficherJeu();

      // // CartePlacement();
      // // CarteRandom();
      aListeCards = [];
      aListeCardsTurn = [];

      restart();
      etatJeu = "jeu";
      initJeu();
      afficherJeu();
    }
  }

  // ===========================================================================
  // QUAND ÉTAT JEU = FIN ++ RESTART CLICK --> RESTART JEU
  // ===========================================================================
  if (etatJeu == "fin") {
    detectCarte(positionXCurseur, positionYCurseur);
    if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == true
    ) {
      bRestartButtonOver = false;
      etatJeu = "jeu";

      aListeCards = [];
      aListeCardsTurn = [];

      restart();
      initJeu();
      afficherJeu();
      turnBackCards();
    }
  }
  // ===========================================================================
  // QUAND ÉTAT JEU = FIN --­> RESTART
  // ===========================================================================

  // if (nNombrePaires == 12){
  //   etatJeu = "fin";
  // }
  // ===========================================================================
  // QUAND ÉTAT JEU = FIN --> RESET + INTRO
  // ===========================================================================
  // else if (etatJeu == "fin") {
  //   afficherFin();
  //   reinitialiser();
  //   etatJeu = "intro";
  // }
}

// function verifierCard(positionXCurseur, positionYCurseur) {
//   let bCollision = verifierCollisions(positionXCurseur, positionYCurseur, x, y, width, height);
//   if (bCollision === true) {
//     // dessinerImage();
//     nNombrePaires++;
//     oAudioFlipCard.play();
//   }
// }

function verifierCollisions(
  positionXCurseur,
  positionYCurseur,
  x,
  y,
  width,
  height,
) {
  // oContexte.fillStyle = "#fff"
  // oContexte.fillRect(x, y, width, height)
  // debugger

  if (
    positionXCurseur >= x &&
    positionXCurseur <= x + width &&
    positionYCurseur >= y &&
    positionYCurseur <= y + height
  ) {
    // console.log("true");
    return true;
  } else {
    // console.log("false");
    return false;
  }
}

// console.log(verifierCollisions);

window.addEventListener("load", init);
