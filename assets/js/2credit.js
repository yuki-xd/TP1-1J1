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

  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  oContexte.drawImage(
    oImageCredit,
    oCredit.x,
    oCredit.y,
    oCredit.width,
    oCredit.height,
  );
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

  // oContexte.font = "bold 35px pixel";
  oContexte.fillStyle = "#0f3f4a";
  oContexte.textAlign = "left";
  oContexte.textBaseline = "top";

  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 130);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("TIM-EE du logo fait par Mélanie Caillol", 325, 130);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 180);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("TADAH! logo fait par Mélanie Caillol", 325, 180);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 230);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("TRISTE logo fait par Mélanie Caillol", 325, 230);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 280);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("RICH dessinée par Mélanie Caillol et rendu", 325, 280);
  oContexte.fillText("par Alicia Sau", 350, 320);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 370);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("HAPPY logo fait par Mélanie Caillol", 325, 370);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 420);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText(
    "LUNETTES dessinée par Mélanie Caillol et rendu",
    325,
    420,
  );
  oContexte.fillText("par Valérie Therrien", 350, 460);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 510);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("COOL logo fait par Mélanie Caillol", 325, 510);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 560);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("CAMERA dessinée par Mélanie Caillol et rendu", 325, 560);
  oContexte.fillText("par Alicia Sau", 350, 600);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 650);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("POKÉTIM logo fait par Maxym Aubin", 325, 650);
  // =============================================================================
  // oContexte.font = "bold 45px pixel";
  // oContexte.fillText(">", 290, 680);
  // -----------------------------------------------------------------------------
  // oContexte.font = "bold 35px pixel";
  // oContexte.fillText("NO AI logo fait par Justin Boissonneault", 325, 680);
  // =============================================================================
  oContexte.font = "bold 45px pixel";
  oContexte.fillText(">", 290, 700);
  // -----------------------------------------------------------------------------
  oContexte.font = "bold 35px pixel";
  oContexte.fillText("ARSON logo dessinée par Mélanie Caillol et", 325, 700);
  oContexte.fillText("vectorisé par Justin Boissonneault", 350, 740);
  // =============================================================================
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
