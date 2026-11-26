// =============================================================================
// INTRO
// =============================================================================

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
// -----------------------------------------------------------------------------
function treeCardsMove() {
  oContexte.fillStyle = "#0F456B";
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
}
// -----------------------------------------------------------------------------
