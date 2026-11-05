function CartePlacement() {
  // debugger;

  while (bPlaceCardsRow <= 6 && bPlaceCardsColumn <= 4) {
    if (bPlaceCardsRow <= 5) {
      oContexte.drawImage(oImageBackCard, oCarte.x + 160 * bPlaceCardsRow, oCarte.y + 160 * bPlaceCardsColumn, oCarte.width, oCarte.height);

      let posX = oCarte.x + 160 * bPlaceCardsRow;
      let posY = oCarte.y + 160 * bPlaceCardsColumn;
      listePositionCards2.push({ posX, posY });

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

  bPlaceCardsColumn = 0;
  bPlaceCardsRow = 0;
}
