function afficherFin() {
  oContexte.fillStyle = "#33334d";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);

  oContexte.font = "60px Pacifico";
  oContexte.fillStyle = "goldenrod";
  oContexte.textAlign = "center";
  oContexte.fillText("Partie terminée", oCanvasHTML.width / 2, oCanvasHTML.height / 2);

  oContexte.font = "30px Pacifico";

  oContexte.fillText(`Cliquez pour recommencer`, oCanvasHTML.width / 2, oCanvasHTML.height / 2 + 180);
}
