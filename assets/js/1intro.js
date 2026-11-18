// function initIntro() {
//   oContexte.fillStyle = "#356689";
//   oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
//   oContexte.globalAlpha = 0.1;
//   oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
//   oContexte.globalAlpha = 1;
// }

let bPositionCardIntro1 = false;
let bButton1 = false;
let bIntroButtonOver = false;
let bTimeeOver = false;

function titledraw() {
  oContexte.drawImage(oImageLogo, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
}

function mouseMove(evenement) {
  let positionXCurseur = evenement.offsetX;
  let positionYCurseur = evenement.offsetY;
  if (
    etatJeu == "intro" &&
    verifierCollisions(positionXCurseur, positionYCurseur, oIntroButton1.x, oIntroButton1.y, oIntroButton1.width, oIntroButton1.height) == true
  ) {
    bIntroButtonOver = true;
  } else if (
    etatJeu == "intro" &&
    verifierCollisions(positionXCurseur, positionYCurseur, oIntroButton1.x, oIntroButton1.y, oIntroButton1.width, oIntroButton1.height) == false
  ) {
    bIntroButtonOver = false;
  }

  if (
    etatJeu == "intro" &&
    verifierCollisions(positionXCurseur, positionYCurseur, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height) == true
  ) {
    bTimeeOver = true;
  } else if (
    etatJeu == "intro" &&
    verifierCollisions(positionXCurseur, positionYCurseur, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height) == false
  ) {
    bTimeeOver = false;
  }
}

// function mouseMoveTimee(evenement) {
//   let positionXCurseur = evenement.offsetX;
//   let positionYCurseur = evenement.offsetY;
//   if (
//     etatJeu == "intro" &&
//     verifierCollisions(positionXCurseur, positionYCurseur, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height) == true
//   ) {
//     bIntroButtonOver = true;
//   } else if (
//     etatJeu == "intro" &&
//     verifierCollisions(positionXCurseur, positionYCurseur, oIntroLogo.x, oIntroLogo.y, oIntroBuoIntroLogotton1.width, oIntroLogo.height) == false
//   ) {
//     bIntroButtonOver = false;
//   }
// }

function afficherIntro() {
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;
  // =============================================================================

  // =============================================================================
  // ===========================================================================
  // BOUTTON
  // ===========================================================================
  if (bIntroButtonOver == true) {
    oContexte.drawImage(oImageIntroButton1A, oIntroButton1A.x, oIntroButton1A.y, oIntroButton1A.width, oIntroButton1A.height);
    oContexte.font = "bold 40px pixel";
    oContexte.fillStyle = "#9f37dc";
    oContexte.textAlign = "center";
    oContexte.textBaseline = "top";
    oContexte.fillText("Cliquez pour commencer", oIntroButton1.x + oIntroButton1.width / 2, oIntroButton1.y + 35);
  } else {
    oContexte.drawImage(oImageIntroButton1, oIntroButton1.x, oIntroButton1.y, oIntroButton1.width, oIntroButton1.height);
    oContexte.font = "bold 35px pixel";
    oContexte.fillStyle = "#0f3f4a";
    oContexte.textAlign = "center";
    oContexte.textBaseline = "top";
    oContexte.fillText("Cliquez pour commencer", oIntroButton1.x + oIntroButton1.width / 2, oIntroButton1.y + 35);
  }

  // ===========================================================================
  // CARTE
  // ===========================================================================
  oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 70, oCarte.width - 30, oCarte.height - 30);
  oContexte.drawImage(oImageBackCard, oCarte.x + 400, oCarte.y - 70, oCarte.width - 30, oCarte.height - 30);
  // oContexte.drawImage(oImageBackCard, oCarte.x + 575, oCarte.y - 70, oCarte.width - 30, oCarte.height - 30);

  // =============================================================================
  // TIM-EE OVER
  // =============================================================================
  if (bTimeeOver == true) {
    oContexte.drawImage(oImageLogo2, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else {
    oContexte.drawImage(oImageLogo, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  }

  // console.log(bTimeeOver);

  // titledraw();

  // oContexte.drawImage(oImageLogoFace1, oIntroLogoFace1.x, oIntroLogoFace1.y, oIntroLogoFace1.width, oIntroLogoFace1.height);
  // ---------------------------------------------------------------------------
  //Version avancé
  // ---------------------------------------------------------------------------

  // if (oCarte.x == 200) {
  //   bPositionCardIntro1 = true;
  // }
  // else if (oCarte.x == 100) {
  //   bPositionCardIntro1 = false;
  // }
  // (!bPositionCardIntro1) ? oCarte.x++ : oCarte.x--;
  // ---------------------------------------------------------------------------

  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Version simple
  // ---------------------------------------------------------------------------
  if (oCarte.x < 200 && !bPositionCardIntro1) {
    oCarte.x += 0.5;

    if (oCarte.x == 200) {
      bPositionCardIntro1 = true;
    }
  } else if (oCarte.x > 100 && bPositionCardIntro1) {
    oCarte.x -= 0.5;

    if (oCarte.x == 100) {
      bPositionCardIntro1 = false;
    }
  }
  // ===========================================================================

  // console.log(oCarte.x, bPositionCardIntro1);

  // ---------------------------------------------------------------------------
}
