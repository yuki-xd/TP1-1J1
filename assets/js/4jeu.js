// =============================================================================
// INIT JEU ==> 1 TIME WHEN CALLED
// =============================================================================

function initJeu() {
  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGJeu, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;

  // restartCards();

  CartePlacement();
  CarteRandom();
}

let aListeCardsTurn = [];
// let nCarteTourne = 0;

function detectCarte(positionXCurseur, positionYCurseur) {
  for (
    let nPositionInList = 0;
    nPositionInList < aListePositionCards2.length;
    nPositionInList++
  ) {
    if (
      verifierCollisions(
        positionXCurseur,
        positionYCurseur,
        aListePositionCards2[nPositionInList].posX,
        aListePositionCards2[nPositionInList].posY,
        150,
        150,
      ) &&
      aListeCardsTurn.length < 2 &&
      aListePositionCards2[nPositionInList].etat === 0
    ) {
      console.log("Carte " + (nPositionInList + 1) + " cliqué");

      aListePositionCards2[nPositionInList].etat = 1;
      oContexte.drawImage(
        aListePositionCards2[nPositionInList].image,
        aListePositionCards2[nPositionInList].posX,
        aListePositionCards2[nPositionInList].posY,
        oCarte.width,
        oCarte.height,
      );
      // nCarteTourne++;

      aListeCardsTurn.push(nPositionInList);

      if (
        aListeCardsTurn.length === 2 &&
        aListePositionCards2[aListeCardsTurn[0]].cardName ===
          aListePositionCards2[aListeCardsTurn[1]].cardName
      ) {
        setTimeout(turnBackCards, 500);
        essaiesPaires++;
      } else if (aListeCardsTurn.length === 2) {
        setTimeout(turnBackCards, 1500);
        console.log(aListeCardsTurn);
        essaiesPaires++;
        // nCarteTourne = 0;
      }
    }
  }
}

function turnBackCards() {
  if (
    aListePositionCards2[aListeCardsTurn[0]].cardName ===
    aListePositionCards2[aListeCardsTurn[1]].cardName
  ) {
    nNombrePaires++;
  } else {
    for (let i = 0; i < aListeCardsTurn.length; i++) {
      oContexte.drawImage(
        oImageBackCard,
        aListePositionCards2[aListeCardsTurn[i]].posX,
        aListePositionCards2[aListeCardsTurn[i]].posY,
        oCarte.width,
        oCarte.height,
      );
      aListePositionCards2[aListeCardsTurn[i]].etat = 0;
    }
  }
  aListeCardsTurn = [];
  // console.log(aListePositionCards2[aListeCardsTurn]);
  if (nNombrePaires == 12) {
    etatJeu = "fin";
  }
}
// =============================================================================
// AFFICHER JEU ==> KEEP REFRESH
// =============================================================================
function afficherJeu() {
  oContexte.clearRect(0, 0, oCanvasHTML.width, 125);

  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, 125);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGJeuScore, 0, 0, nLargeurCanvas, 125);
  oContexte.globalAlpha = 1;

  // CarteRandom();

  dessinerTitre();
  dessinerEssaies();
  dessinerPaires();

  // if (
  //   etatJeu == "jeu" &&
  //   verifierCollisions(
  //     positionXCurseur,
  //     positionYCurseur,
  //     oImageButtonRestart.x,
  //     oImageButtonRestart.y,
  //     oImageButtonRestart.width,
  //     oImageButtonRestart.height,
  //   ) == true
  // ) {
  //   bRestartButtonOver = true;
  // } else if (
  //   etatJeu == "jeu" &&
  //   verifierCollisions(
  //     positionXCurseur,
  //     positionYCurseur,
  //     oImageButtonRestart.x,
  //     oImageButtonRestart.y,
  //     oImageButtonRestart.width,
  //     oImageButtonRestart.height,
  //   ) == false
  // ) {
  //   bRestartButtonOver = false;
  // }

  if (bRestartButtonOver == true) {
    oImageButtonRestart.image.src = oImageButtonRestart.srcHover;
  } else {
    oImageButtonRestart.image.src = oImageButtonRestart.src;
  }
  oContexte.drawImage(
    oImageButtonRestart.image,
    oImageButtonRestart.x,
    oImageButtonRestart.y,
    oImageButtonRestart.width,
    oImageButtonRestart.height,
  );

  // ===========================================================================
  // PLACE CARDS
  // ===========================================================================

  // debugger;

  // for (bPlaceCardsRow = 0; bPlaceCardsRow < 6; bPlaceCardsRow++) {
  //   oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);
  // }

  // for (bPlaceCardsRow = 0; bPlaceCardsRow < listePositionCards.length; bPlaceCardsRow++) {
  //   // oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);
  //   oContexte.drawImage(oImageBackCard, oCarte.x, oCarte.y, oCarte.width, oCarte.height);
  // }

  // =============================================================================
  // let listePositionCards = [
  //   // ----- ROW 1 --------------------------------------------------------------------
  //   { x: 175, y: 150 },
  //   { x: 330, y: 150 },
  //   { x: 490, y: 150 },
  //   { x: 650, y: 150 },
  //   { x: 810, y: 150 },
  //   { x: 970, y: 150 },
  //   // ----- ROW 2 --------------------------------------------------------------------
  //   { x: 175, y: 310 },
  //   { x: 330, y: 310 },
  //   { x: 490, y: 310 },
  //   { x: 650, y: 310 },
  //   { x: 810, y: 310 },
  //   { x: 970, y: 310 },
  //   // ----- ROW 3 --------------------------------------------------------------------
  //   { x: 175, y: 470 },
  //   { x: 330, y: 470 },
  //   { x: 490, y: 470 },
  //   { x: 650, y: 470 },
  //   { x: 810, y: 470 },
  //   { x: 970, y: 470 },
  //   // ----- ROW 4 --------------------------------------------------------------------
  //   { x: 175, y: 630 },
  //   { x: 330, y: 630 },
  //   { x: 490, y: 630 },
  //   { x: 650, y: 630 },
  //   { x: 810, y: 630 },
  //   { x: 970, y: 630 },
  //   // -------------------------------------------------------------------------
  // ];
  // =============================================================================

  // =============================================================================
  // WAIT FOR MUSIC DELAY TO PLACE CARDS
  // =============================================================================
  // while (bPlaceCardsRow <= 6) {
  //   oAudioFlipCard.play();
  //   if (minuterieJeu >= 100) {
  //     if (minuterieJeu <= 110) {
  //       oContexte.globalAlpha = (minuterieJeu - 100) / 10;
  //     }
  //     oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y, oCarte.width, oCarte.height);
  //     oContexte.globalAlpha = 1;
  //   }

  //   if (minuterieJeu >= 120) {
  //     if (minuterieJeu <= 130) {
  //       oContexte.globalAlpha = (minuterieJeu - 120) / 10;
  //     }
  //     oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160, oCarte.width, oCarte.height);

  //     oContexte.globalAlpha = 1;
  //   }

  //   if (minuterieJeu >= 140) {
  //     if (minuterieJeu <= 150) {
  //       oContexte.globalAlpha = (minuterieJeu - 140) / 10;
  //     }
  //     oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 320, oCarte.width, oCarte.height);

  //     oContexte.globalAlpha = 1;
  //   }

  //   if (minuterieJeu >= 160) {
  //     if (minuterieJeu <= 170) {
  //       oContexte.globalAlpha = (minuterieJeu - 160) / 10;
  //     }
  //     oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 480, oCarte.width, oCarte.height);
  //     oContexte.globalAlpha = 1;
  //   }

  //   bPlaceCardsRow++;
  // }
  // oAudioFlipCard.pause();
  // bPlaceCardsRow = 0;
  // minuterieJeu++;

  // =============================================================================
  // NO WAIT INSTANT PLACE CARDS
  // =============================================================================

  //   while (bPlaceCardsRow <= 6) {
  //     if (minuterieJeu <= 10) {
  //       oContexte.globalAlpha = minuterieJeu / 10;
  //     }

  //     oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y, 150, 150);
  //     oContexte.globalAlpha = 1;

  //     if (minuterieJeu >= 30) {
  //       if (minuterieJeu <= 40) {
  //         oContexte.globalAlpha = minuterieJeu - 30 / 10;
  //       }
  //       oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160, 150, 150);
  //       oContexte.globalAlpha = 1;
  //     }

  //     if (minuterieJeu >= 60) {
  //       if (minuterieJeu <= 70) {
  //         oContexte.globalAlpha = (minuterieJeu - 60) / 10;
  //       }
  //       oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 320, 150, 150);
  //       oContexte.globalAlpha = 1;
  //     }

  //     if (minuterieJeu >= 90) {
  //       if (minuterieJeu <= 100) {
  //         oContexte.globalAlpha = (minuterieJeu - 90) / 10;
  //       }
  //       oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 480, 150, 150);
  //       oContexte.globalAlpha = 1;
  //     }
  //     bPlaceCardsRow++;
  //   }
  //   bPlaceCardsRow = 0;
  //   minuterieJeu++;

  // =============================================================================
  //
  // =============================================================================
  // console.log(oCarte.x, oCarte.y);
}

// =============================================================================
// FUNCTIONS
// =============================================================================

function dessinerEssaies() {
  oContexte.font = "25px OCR";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "left";
  oContexte.fillText("Essaies: " + Math.floor(essaiesPaires), 250, 100);
}

function dessinerPaires() {
  oContexte.font = "25px OCR";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "right";
  // oContexte.clearRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);

  oContexte.fillText("Paires: " + nNombrePaires, nLargeurCanvas - 250, 100);
}
function dessinerTitre() {
  // oContexte.font = "bold 50px pixel";
  // oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "center";
  // oContexte.fillText("Match the", nLargeurCanvas - 650, 20);
  // oContexte.fillText("TIM-EE!", nLargeurCanvas - 650, 70);

  oContexte.drawImage(
    oImageLogoTexte.image,
    oImageLogoTexte.x,
    oImageLogoTexte.y + 20,
    oImageLogoTexte.width,
    oImageLogoTexte.height,
  );
}
// function dessinerImageBack() {
//   oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);
// }

// function dessinerImage() {
//   oContexte.drawImage(oImageTimEEBean, oCarte.x, oCarte.y);
// }
