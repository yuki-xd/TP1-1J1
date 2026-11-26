function CartePlacement() {
  // debugger;
  oCarte.x = 175;
  oCarte.y = 150;

  while (bPlaceCardsRow <= 6 && bPlaceCardsColumn <= 4) {
    if (bPlaceCardsRow <= 5) {
      oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);

      let posX = oCarte.x + 160 * bPlaceCardsRow;
      let posY = oCarte.y + 160 * bPlaceCardsColumn;
      listePositionCards2.push({ posX, posY });
      aListeCardsRandom.push({ posX, posY });

      bPlaceCardsRow++;
    } else if (bPlaceCardsRow == 6) {
      bPlaceCardsColumn++;
      bPlaceCardsRow = 0;
      if (bPlaceCardsColumn == 4) {
        bPlaceCardsColumn = 4;
        bPlaceCardsRow = 6;
      }
    }
  }
  console.log(listePositionCards2);
  // console.log(aListeCardsRandomX);

  bPlaceCardsColumn = 0;
  bPlaceCardsRow = 0;

  oContexte.drawImage(oImageTimEEBean, 175, 150, 150, 150);
}

let aListeCardsRandom = [
  "bean",
  "bean",
  "cam",
  "cam",
  "cool",
  "cool",
  "crochet",
  "crochet",
  "glasses",
  "glasses",
  "happy",
  "happy",
  "money",
  "money",
  "sadge",
  "sadge",
  "tadah",
  "tadah",
  "vid",
  "vid",
  "arson",
  "arson",
  "tadah-bug",
  "tadah-bug",
];

// let aListeCardsRandomX = listePositionCards2.posX[];
// let aListeCardsRandomY = listePositionCards2.posY[];
console.log(aListeCardsRandom);

let aCardsRandomEtats = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

let nFirstCard = -1;
let nSecondCard = -1;

let bAttentePaires; // Temps d'attente
let nAttempts = 0;
let nNombrePaires = 0; // Nombre de paires collectées par le joueur

// let carteRandom;
function CarteRandom() {
  for (let i = 0; 1 < aListeCardsRandom.length; i++) {
    let nCarteRandom = Math.floor(Math.random() * aListeCardsRandom.length);

    let sWaitCard = aListeCardsRandom[i];

    aListeCardsRandom[i] = aListeCardsRandom[nCarteRandom];

    aListeCardsRandom[nCarteRandom] = sWaitCard;
    console.log(aListeCardsRandom);
  }

  // return listePositionCards2[carteRandom];
  // listePositionCards2.splice(carteRandom, 1);
}
// console.log(carteRandom, CarteRandom);
