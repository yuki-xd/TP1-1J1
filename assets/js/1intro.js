// function initIntro() {
//   oContexte.fillStyle = "#356689";
//   oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
//   oContexte.globalAlpha = 0.1;
//   oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
//   oContexte.globalAlpha = 1;
// }

let bPositionCardIntro1 = false;
let bButton1 = false;

function afficherIntro() {
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;

  // ===========================================================================
  // BOUTTON
  // ===========================================================================
  oContexte.drawImage(oImageIntroButton1A, oIntroButton1A.x + 350, oIntroButton1A.y + 700, oIntroButton1.width - 1150, oIntroButton1.height - 200);
  oContexte.drawImage(oImageIntroButton1, oIntroButton1.x + 350, oIntroButton1.y + 700, oIntroButton1.width - 1150, oIntroButton1.height - 200);
  oContexte.drawImage(oImageITextFR, 385, 730, 500, 50);

  // if (oIntroButton1.width < 610 && !bButton1) {
  //   oIntroButton1.width++;
  //   oIntroButton1.height++;

  //   if (oIntroButton1 == 600) {
  //     bButton1 = true;
  //   }
  // } else if (oIntroButton1.width > 100 && bButton1) {
  //   oIntroButton1.width--;
  //   oIntroButton1.height--;
  // }

  // console.log(oIntroButton1.width, oIntroButton1.height, bButton1);
  // ===========================================================================
  // CARTE
  // ===========================================================================
  oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);
  oContexte.drawImage(oImageBackCard, oCarte.x + 400, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);
  oContexte.drawImage(oImageBackCard, oCarte.x + 575, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);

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
