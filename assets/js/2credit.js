function afficherCredit() {
  // ---------------------------------------------------------------------------
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;
  treeCardsMove();
  // // -----------------------------------------------------------------------------
  // oContexte.fillStyle = "#0F456B";
  // // oContexte.fillRect(0, 0, oCarte.width - 50, oCarte.height - 50);
  // oContexte.fillRect(oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  // oContexte.fillRect(oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  // oContexte.fillRect(oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);

  // oContexte.globalAlpha = 0.4;

  // oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  // oContexte.drawImage(oImageBackCard, oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  // oContexte.drawImage(oImageBackCard, oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
  // oContexte.globalAlpha = 1;
  // if (oCarte.x < 200 && !bPositionCardIntro1) {
  //   oCarte.x += 0.25;

  //   if (oCarte.x == 200) {
  //     bPositionCardIntro1 = true;
  //   }
  // } else if (oCarte.x > 100 && bPositionCardIntro1) {
  //   oCarte.x -= 0.25;

  //   if (oCarte.x == 100) {
  //     bPositionCardIntro1 = false;
  //   }
  // }
  // ---------------------------------------------------------------------------
  oContexte.drawImage(oImageCredit, oCredit.x, oCredit.y, oCredit.width, oCredit.height);
  // console.log(bCreditXButtonOver);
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
// function treeCardsMove(){
//     oContexte.fillStyle = "#356689";
//   oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
//   oContexte.globalAlpha = 0.1;
//   oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
//   oContexte.globalAlpha = 1;
//   // -----------------------------------------------------------------------------
//   oContexte.fillStyle = "#0F456B";
//   // oContexte.fillRect(0, 0, oCarte.width - 50, oCarte.height - 50);
//   oContexte.fillRect(oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
//   oContexte.fillRect(oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
//   oContexte.fillRect(oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);

//   oContexte.globalAlpha = 0.4;

//   oContexte.drawImage(oImageBackCard, oCarte.x + 225, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
//   oContexte.drawImage(oImageBackCard, oCarte.x + 350, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
//   oContexte.drawImage(oImageBackCard, oCarte.x + 475, oCarte.y - 120, oCarte.width - 50, oCarte.height - 50);
//   oContexte.globalAlpha = 1;
//   if (oCarte.x < 200 && !bPositionCardIntro1) {
//     oCarte.x += 0.25;

//     if (oCarte.x == 200) {
//       bPositionCardIntro1 = true;
//     }
//   } else if (oCarte.x > 100 && bPositionCardIntro1) {
//     oCarte.x -= 0.25;

//     if (oCarte.x == 100) {
//       bPositionCardIntro1 = false;
//     }
//   }
// }
