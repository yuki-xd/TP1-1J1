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
let bCreditButtonOver = false;
let bCreditXButtonOver = false;
let bRestartButtonOver = false;

let bTimeeOver = false;
let bPositionLogo = false;
let bPositionEarL = false;
let bPositionEarR = false;

function titledraw() {
  oContexte.drawImage(
    oImageLogo,
    oIntroLogo.x,
    oIntroLogo.y,
    oIntroLogo.width,
    oIntroLogo.height,
  );
}
//========================================================================
//                     MOUSEMOVE EVENEMENT HOVER
//------------------------------------------------------------------------

//------------------------------------------------------------------------


function mouseMove(evenement) {
  let positionXCurseur = evenement.offsetX;
  let positionYCurseur = evenement.offsetY;

  //------------------------------------------------------
  //? SI étatJeu = INTRO + Collision Boutton Intro
  //------------------------------------------------------

  //* HOVER (cliquez pour commencer) --> return true
  if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonIntro.x,
      oImageButtonIntro.y,
      oImageButtonIntro.width,
      oImageButtonIntro.height,
    ) == true
  ) {
    bIntroButtonOver = true;
  }

  //! HOVER (cliquez pour commencer) --> return false
  else if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonIntro.x,
      oImageButtonIntro.y,
      oImageButtonIntro.width,
      oImageButtonIntro.height,
    ) == false
  ) {
    bIntroButtonOver = false;
  }
  //------------------------------------------------------
  //? SI étatJeu = INTRO + Collision Boutton Crédit
  //------------------------------------------------------

  //* HOVER (Credit) --> return true
  if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonCredit.x,
      oImageButtonCredit.y,
      oImageButtonCredit.width,
      oImageButtonCredit.height,
    ) == true
  ) {
    bCreditButtonOver = true;
  }

  //! HOVER (Credit) --> return false
  else if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonCredit.x,
      oImageButtonCredit.y,
      oImageButtonCredit.width,
      oImageButtonCredit.height,
    ) == false
  ) {
    bCreditButtonOver = false;
  }

  //-----------------------------------------------------------
  //? SI étatJeu = CREDIT + Collision Boutton Afficher Crédit
  //-----------------------------------------------------------

  //* HOVER (Afficher Credit) --> return true
  if (
    etatJeu == "credit" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonAfficherCredit.x,
      oImageButtonAfficherCredit.y,
      oImageButtonAfficherCredit.width,
      oImageButtonAfficherCredit.height,
    ) == true
  ) {
    bCreditXButtonOver = true;
  }

  //! HOVER (Afficher Credit) --> return false
  else if (
    etatJeu == "credit" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oImageButtonAfficherCredit.x,
      oImageButtonAfficherCredit.y,
      oImageButtonAfficherCredit.width,
      oImageButtonAfficherCredit.height,
    ) == false
  ) {
    bCreditXButtonOver = false;
  }
  //------------------------------------------------------
  //? SI étatJeu = Credit + Collision Boutton Afficher Crédit
  //------------------------------------------------------
  
  
    //* HOVER (Credit) --> return true
  if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oIntroLogo.x,
      oIntroLogo.y,
      oIntroLogo.width,
      oIntroLogo.height,
    ) == true
  ) {
    bTimeeOver = true;
  } 

  //! HOVER (Credit) --> return false
  else if (
    etatJeu == "intro" &&
    verifierCollisions(
      positionXCurseur,
      positionYCurseur,
      oIntroLogo.x,
      oIntroLogo.y,
      oIntroLogo.width,
      oIntroLogo.height,
    ) == false
  ) {
    bTimeeOver = false;
  }

  //------------------------------------------------------
  //?
  //------------------------------------------------------
  
    //* HOVER (Credit) --> return true
  if (
    (etatJeu == "jeu" &&
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == true) ||
    (etatJeu == "fin" &&
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == true)
  ) {
    bRestartButtonOver = true;
  } 
  
  //! HOVER (Credit) --> return false
  else if (
    (etatJeu == "jeu" &&
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == false) ||
    (etatJeu == "fin" &&
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        oImageButtonRestart.x,
        oImageButtonRestart.y,
        oImageButtonRestart.width,
        oImageButtonRestart.height,
      ) == false)
  ) {
    bRestartButtonOver = false;
  }
}

//========================================================================**/

function afficherIntro() {
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;

  // ===========================================================================
  // BOUTTON
  // ===========================================================================

  if (bCreditButtonOver == true) {
    oImageButtonCredit.image.src = oImageButtonCredit.srcHover;
  } else {
    oImageButtonCredit.image.src = oImageButtonCredit.src;
  }
  oContexte.drawImage(
    oImageButtonCredit.image,
    oImageButtonCredit.x,
    oImageButtonCredit.y,
    oImageButtonCredit.width,
    oImageButtonCredit.height,
  );

  // -----------------------------------------------------------------------------

  if (bIntroButtonOver == true) {
    oImageButtonIntro.image.src = oImageButtonIntro.srcHover;

    oContexte.font = "bold 38px pixel";
    oContexte.fillStyle = "#9f37dc";
  } else {
    oImageButtonIntro.image.src = oImageButtonIntro.src;

    oContexte.font = "bold 35px pixel";
    oContexte.fillStyle = "#0f3f4a";
  }
  oContexte.drawImage(
    oImageButtonIntro.image,
    oImageButtonIntro.x,
    oImageButtonIntro.y,
    oImageButtonIntro.width,
    oImageButtonIntro.height,
  );
  oContexte.fillText(
    "Cliquez pour commencer",
    oImageButtonIntro.x + oImageButtonIntro.width / 2,
    oImageButtonIntro.y + 35,
  );
  oContexte.textAlign = "center";
  oContexte.textBaseline = "top";

  // ===========================================================================
  // CARTE
  // ===========================================================================

  treeCardsMove();

  // =============================================================================
  // TIM-EE OVER
  // =============================================================================
  DrawTextFunny();

  oContexte.drawImage(
    oImageLogoEarL,
    oIntroLogoEarL.x,
    oIntroLogoEarL.y,
    oIntroLogoEarL.width,
    oIntroLogoEarL.height,
  );
  oContexte.drawImage(
    oImageLogoEarR,
    oIntroLogoEarR.x,
    oIntroLogoEarR.y,
    oIntroLogoEarR.width,
    oIntroLogoEarR.height,
  );

  if (bTimeeOver == true) {
    oContexte.drawImage(
      oImageLogo2,
      oIntroLogo.x,
      oIntroLogo.y,
      oIntroLogo.width,
      oIntroLogo.height,
    );
  } else {
    oContexte.drawImage(
      oImageLogo,
      oIntroLogo.x,
      oIntroLogo.y,
      oIntroLogo.width,
      oIntroLogo.height,
    );
  }

  if (oIntroLogo.y < 90 && !bPositionLogo) {
    oIntroLogo.y += 0.125;

    if (oIntroLogo.y == 90) {
      bPositionLogo = true;
    }
  } else if (oIntroLogo.y > 80 && bPositionLogo) {
    oIntroLogo.y -= 0.125;

    if (oIntroLogo.y == 80) {
      bPositionLogo = false;
    }
  }

  if (oIntroLogoEarL.y < 71 && !bPositionEarL) {
    oIntroLogoEarL.y += 0.125;

    if (oIntroLogoEarL.y == 71) {
      bPositionEarL = true;
    }
  } else if (oIntroLogoEarL.y > 60 && bPositionEarL) {
    oIntroLogoEarL.y -= 0.125;

    if (oIntroLogoEarL.y == 60) {
      bPositionEarL = false;
    }
  }

  if (oIntroLogoEarR.y < 71 && !bPositionEarR) {
    oIntroLogoEarR.y += 0.125;

    if (oIntroLogoEarR.y == 71) {
      bPositionEarR = true;
    }
  } else if (oIntroLogoEarR.y > 65 && bPositionEarR) {
    oIntroLogoEarR.y -= 0.125;

    if (oIntroLogoEarR.y == 65) {
      bPositionEarR = false;
    }
  }
}
