// function initIntro() {
//   oContexte.fillStyle = "#356689";
//   oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
//   oContexte.globalAlpha = 0.1;
//   oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
//   oContexte.globalAlpha = 1;
// }
let bPositionCardIntro1 = false;

function afficherIntro() {
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;

  oContexte.drawImage(oImageIntroButton1A, oIntroButton1A.x, oIntroButton1A.y, oIntroButton1A.width, oIntroButton1A.height);
  oContexte.drawImage(oImageIntroButton1, oIntroButton1.x, oIntroButton1.y, oIntroButton1.width, oIntroButton1.height);

  // ---------------------------------------------------------------------------
  // let bPositionCardIntro1 = false;
  // nPositionCardIntro1G = 0;
  // if (oCarte.x == 200) {
  //   bPositionCardIntro1 = true;
  // }
  // else if (oCarte.x == 100) {
  //   bPositionCardIntro1 = false;
  // }
  // (!bPositionCardIntro1) ? oCarte.x++ : oCarte.x--;

  if (oCarte.x < 200 && !bPositionCardIntro1) {
    oCarte.x++;

    if (oCarte.x == 200) {
      bPositionCardIntro1 = true;
    }
  } else if (oCarte.x > 100 && bPositionCardIntro1) {
    oCarte.x--;

    if (oCarte.x == 100) {
      bPositionCardIntro1 = false;
    }
  }

  // else

  // if (oCarte.x <= 201 && nPositionCardIntro1G == 1) {
  //   oCarte.x--;
  // } else if (oCarte.x == 100) {
  //   nPositionCardIntro1G = 0;
  // }

  // if (nPositionCardIntro1D < 10) {
  //   oCarte.x++;
  //   nPositionCardIntro1D++;
  //   // nPositionCardIntro1D++;

  // }
  console.log(oCarte.x, nPositionCardIntro1G, bPositionCardIntro1);
  // if (nPositionCardIntro1D = 60) {
  //   oCarte.x--;
  //   nPositionCardIntro1D--;
  //   // console.log(nPositionCardIntro1D);
  // }

  // while (nPositionCardIntro1D < 10) {
  //    else {
  //     //   oCarte.x = oCarte.x
  //   } else {
  //     nPositionCardIntro1D = 11;
  //   }
  // }
  // while (nPositionCardIntro1G <= 10) {
  //   oCarte.x++;
  //   nPositionCardIntro1G++;
  // }
  // while (nPositionCardIntro1 >= 10) {
  //   oCarte.x--;
  // }
  // ---------------------------------------------------------------------------

  oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);
  oContexte.drawImage(oImageBackCard, oCarte.x + 400, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);
  oContexte.drawImage(oImageBackCard, oCarte.x + 575, oCarte.y - 70, oCarte.width - 25, oCarte.height - 25);

  // oContexte.font = "60px Pacifico";
  // oContexte.fillStyle = "#E08747";
  // oContexte.textAlign = "center";
  // oContexte.fillText(sTitre, oCanvasHTML.width / 2, oCanvasHTML.height / 2);

  // oContexte.fillStyle = "#E08747";

  // oContexte.font = "30px Pacifico";
  // oContexte.fillText("Cliquez pour commencer", oCanvasHTML.width / 2, oCanvasHTML.height / 2 + 90);
}
