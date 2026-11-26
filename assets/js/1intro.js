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

let bTimeeOver = false;
let bPositionLogo = false;
let bPositionEarL = false;
let bPositionEarR = false;

function titledraw() {
  oContexte.drawImage(oImageLogo, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
}

function mouseMove(evenement) {
  let positionXCurseur = evenement.offsetX;
  let positionYCurseur = evenement.offsetY;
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
  } else if (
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
  // ---------------------------------------------------------------------------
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
  } else if (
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

  // -----------------------------------------------------------------------------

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
  } else if (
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
  // ---------------------------------------------------------------------------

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

  if (bCreditButtonOver == true) {
    oImageButtonCredit.image.src = oImageButtonCredit.srcHover;
  } else {
    oImageButtonCredit.image.src = oImageButtonCredit.src;
  }
  oContexte.drawImage(oImageButtonCredit.image, oImageButtonCredit.x, oImageButtonCredit.y, oImageButtonCredit.width, oImageButtonCredit.height);

  if (bIntroButtonOver == true) {
    oImageButtonIntro.image.src = oImageButtonIntro.srcHover;

    oContexte.font = "bold 38px pixel";
    oContexte.fillStyle = "#9f37dc";
  } else {
    oImageButtonIntro.image.src = oImageButtonIntro.src;

    oContexte.font = "bold 35px pixel";
    oContexte.fillStyle = "#0f3f4a";
    // oContexte.drawImage(oImageIntroButton1, oIntroButton1.x, oIntroButton1.y, oIntroButton1.width, oIntroButton1.height);
  }
  oContexte.drawImage(oImageButtonIntro.image, oImageButtonIntro.x, oImageButtonIntro.y, oImageButtonIntro.width, oImageButtonIntro.height);
  oContexte.fillText("Cliquez pour commencer", oImageButtonIntro.x + oImageButtonIntro.width / 2, oImageButtonIntro.y + 35);
  oContexte.textAlign = "center";
  oContexte.textBaseline = "top";

  // ===========================================================================
  // CARTE
  // ===========================================================================
  oContexte.fillStyle = "#0F456B";
  // oContexte.fillRect(0, 0, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);

  oContexte.globalAlpha = 0.4;

  oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.drawImage(oImageBackCard, oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.drawImage(oImageBackCard, oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.globalAlpha = 1;

  // =============================================================================
  // TIM-EE OVER
  // =============================================================================
  DrawTextFunny();

  oContexte.drawImage(oImageLogoEarL, oIntroLogoEarL.x, oIntroLogoEarL.y, oIntroLogoEarL.width, oIntroLogoEarL.height);
  oContexte.drawImage(oImageLogoEarR, oIntroLogoEarR.x, oIntroLogoEarR.y, oIntroLogoEarR.width, oIntroLogoEarR.height);

  if (bTimeeOver == true) {
    oContexte.drawImage(oImageLogo2, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else {
    oContexte.drawImage(oImageLogo, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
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

  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // console.log(oIntroLogoEarL.y, oIntroLogoEarR.y);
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
    oCarte.x += 0.25;

    if (oCarte.x == 200) {
      bPositionCardIntro1 = true;
    }
  } else if (oCarte.x > 100 && bPositionCardIntro1) {
    oCarte.x -= 0.25;

    if (oCarte.x == 100) {
      bPositionCardIntro1 = false;
    }
  }
  // ===========================================================================

  // console.log(oCarte.x, bPositionCardIntro1);

  // ---------------------------------------------------------------------------
}
// let bRandomText = false;
// function randomText() {
//   if (nRandomText == 0 && !bRandomText) {
//     // nRandomText = Math.floor(Math.random() * 10);
//     let nRandomText = Math.floor(Math.random() * 10 + 1);
//     console.log(nRandomText);
//     if (nRandomText <= 8) {
//       bRandomText = true;
//     }
//   }
// }

function DrawTextFunny() {
  if (nRandomText == 1) {
    oContexte.drawImage(oImageBinary, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 2) {
    oContexte.drawImage(oImageBinary2, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 3) {
    oContexte.drawImage(oImageGambling, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 4) {
    oContexte.drawImage(oImageHey, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 5) {
    oContexte.drawImage(oImageMention, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 6) {
    oContexte.drawImage(oImageSOGEESPY, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 7) {
    oContexte.drawImage(oImageUmmm, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  } else if (nRandomText == 8) {
    oContexte.drawImage(oImageVtuber, oIntroLogo.x, oIntroLogo.y, oIntroLogo.width, oIntroLogo.height);
  }
}

function afficherCredit() {
  // ---------------------------------------------------------------------------
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;
  // -----------------------------------------------------------------------------
  oContexte.fillStyle = "#0F456B";
  // oContexte.fillRect(0, 0, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.fillRect(oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);

  oContexte.globalAlpha = 0.4;

  oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.drawImage(oImageBackCard, oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.drawImage(oImageBackCard, oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  oContexte.globalAlpha = 1;
  if (oCarte.x < 200 && !bPositionCardIntro1) {
    oCarte.x += 0.25;

    if (oCarte.x == 200) {
      bPositionCardIntro1 = true;
    }
  } else if (oCarte.x > 100 && bPositionCardIntro1) {
    oCarte.x -= 0.25;

    if (oCarte.x == 100) {
      bPositionCardIntro1 = false;
    }
  }
  // ---------------------------------------------------------------------------
  oContexte.drawImage(oImageCredit, oCredit.x, oCredit.y, oCredit.width, oCredit.height);
console.log(bCreditXButtonOver);
  if (bCreditXButtonOver == true) {
    oImageButtonAfficherCredit.image.src = oImageButtonAfficherCredit.srcHover;
  } else {
    oImageButtonAfficherCredit.image.src = oImageButtonAfficherCredit.src;
  }
  oContexte.drawImage(
    oImageButtonAfficherCredit.image,
    oImageButtonAfficherCredit.x,
    oImageButtonAfficherCredit.y,
    oImageButtonAfficherCredit.width,
    oImageButtonAfficherCredit.height,
  );
}
