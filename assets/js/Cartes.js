function CartePlacement() {
  // debugger;
  oCarte.x = 175;
  oCarte.y = 200;

  while (bPlaceCardsRow <= 6 && bPlaceCardsColumn <= 4) {
    if (bPlaceCardsRow <= 5) {
      oContexte.drawImage(
        oImageBackCard,
        oCarte.x + 160 * bPlaceCardsRow,
        oCarte.y + 160 * bPlaceCardsColumn,
        oCarte.width,
        oCarte.height,
      );

      let posX = oCarte.x + 160 * bPlaceCardsRow;
      let posY = oCarte.y + 160 * bPlaceCardsColumn;
      let etat = 0;
      aListePositionCards2.push({ posX, posY, etat });
      // aListeCardsRandom.push({ posX, posY });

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
  console.log(aListePositionCards2);

  // console.log(aListeCardsRandomX);

  bPlaceCardsColumn = 0;
  bPlaceCardsRow = 0;
}

let aListeCardsBase = [
  {
    name: "bean",
    image: new Image(),
    src: "./assets/images/Bean_TIM-EE no background.webp",
  },
  {
    name: "bean",
    image: new Image(),
    src: "./assets/images/Bean_TIM-EE no background.webp",
  },

  { name: "cam", image: new Image(), src: "./assets/images/cam_TIM-EE.webp" },
  { name: "cam", image: new Image(), src: "./assets/images/cam_TIM-EE.webp" },

  { name: "cool", image: new Image(), src: "./assets/images/cool_TIM-EE.webp" },
  { name: "cool", image: new Image(), src: "./assets/images/cool_TIM-EE.webp" },

  {
    name: "crochet",
    image: new Image(),
    src: "./assets/images/crochet-sticker_TIM-EE.webp",
  },
  {
    name: "crochet",
    image: new Image(),
    src: "./assets/images/crochet-sticker_TIM-EE.webp",
  },

  {
    name: "glasses",
    image: new Image(),
    src: "./assets/images/glasses_TIM-EE.webp",
  },
  {
    name: "glasses",
    image: new Image(),
    src: "./assets/images/glasses_TIM-EE.webp",
  },

  {
    name: "happy",
    image: new Image(),
    src: "./assets/images/happy_TIM-EE.webp",
  },
  {
    name: "happy",
    image: new Image(),
    src: "./assets/images/happy_TIM-EE.webp",
  },

  {
    name: "money",
    image: new Image(),
    src: "./assets/images/money_TIM-EE.webp",
  },
  {
    name: "money",
    image: new Image(),
    src: "./assets/images/money_TIM-EE.webp",
  },

  {
    name: "sadge",
    image: new Image(),
    src: "./assets/images/sadge_TIM-EE.webp",
  },
  {
    name: "sadge",
    image: new Image(),
    src: "./assets/images/sadge_TIM-EE.webp",
  },

  {
    name: "tadah",
    image: new Image(),
    src: "./assets/images/tadah_TIM-EE.webp",
  },
  {
    name: "tadah",
    image: new Image(),
    src: "./assets/images/tadah_TIM-EE.webp",
  },

  {
    name: "vid",
    image: new Image(),
    src: "./assets/images/TIM-EE VID-EE-O no background.webp",
  },
  {
    name: "vid",
    image: new Image(),
    src: "./assets/images/TIM-EE VID-EE-O no background.webp",
  },

  {
    name: "arson",
    image: new Image(),
    src: "./assets/images/TIM-EEarson.webp",
  },
  {
    name: "arson",
    image: new Image(),
    src: "./assets/images/TIM-EEarson.webp",
  },

  {
    name: "tadah-bug",
    image: new Image(),
    src: "./assets/images/tadah-bug_TIM-EE.webp",
  },
  {
    name: "tadah-bug",
    image: new Image(),
    src: "./assets/images/tadah-bug_TIM-EE.webp",
  },
];

for (let i = 0; i < aListeCardsBase.length; i++) {
  aListeCardsBase[i].image.src = aListeCardsBase[i].src;
  // console.log(aListeCardsBase[i].image);
}
// console.log(aListeCardsBase);

let aListeCards = aListeCardsBase;
// let nAttempts = 0;
let nNombrePaires = 0; // Nombre de paires collectées par le joueur

function CarteRandom() {
  for (let i = 0; i < aListePositionCards2.length; i++) {
    let nRandomCard = Math.floor(Math.random() * aListeCards.length);

    aListePositionCards2[i].cardName = aListeCards[nRandomCard].name;
    aListePositionCards2[i].image = aListeCards[nRandomCard].image;
    // console.log(aListeCards.length);

    aListeCards.splice(nRandomCard, 1);

    // oContexte.drawImage(aListePositionCards2[i].image, aListePositionCards2[i].posX, aListePositionCards2[i].posY, oCarte.width, oCarte.height);
  }

  // console.log(aListePositionCards2);
}
// console.log(carteRandom, CarteRandom);

// function restartCards(){
//  bAttentePaires; // Temps d'attente
//  nAttempts = 0;
//  nNombrePaires = 0; // Nombre de paires collectées par le joueur
// }
