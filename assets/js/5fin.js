function afficherFin() {
  oContexte.drawImage(
    oImageCredit,
    oCredit.x,
    oCredit.y,
    oCredit.width,
    oCredit.height,
  );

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

  // oContexte.fillStyle = "#356689";
  // oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);

  oContexte.font = "bold 100px pixel";
  // oContexte.fillStyle = "goldenrod";
  oContexte.fillStyle = "#356689";
  oContexte.fillStyle = "#0f3f4a";

  oContexte.textAlign = "center";
  oContexte.fillText(
    "Partie terminée",
    oCanvasHTML.width / 2,
    oCanvasHTML.height / 2 - 250,
  );
  oContexte.textAlign = "center";
  oContexte.fillText(
    "Bravo !",
    oCanvasHTML.width / 2,
    oCanvasHTML.height / 2 - 150,
  );

  oContexte.font = "bold 60px pixel";

  oContexte.fillText(
    "Vous avez trouvé(e) ",
    oCanvasHTML.width / 2,
    oCanvasHTML.height / 2 + 50,
  );
  oContexte.fillText(
    "toutes les paires ",
    oCanvasHTML.width / 2,
    oCanvasHTML.height / 2 + 150,
  );
  oContexte.fillText(
    "en " + essaiesPaires + " essais !",
    oCanvasHTML.width / 2,
    oCanvasHTML.height / 2 + 250,
  );
}
