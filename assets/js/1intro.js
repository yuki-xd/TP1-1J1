function afficherIntro() {


  oContexte.fillStyle = "#356689";
  oContexte.fillRect(0, 0, oCanvasHTML.width, oCanvasHTML.height);
  oContexte.globalAlpha = 0.1;
  oContexte.drawImage(oImageBGIntro, 0, 0, nLargeurCanvas, nHauteurCanvas);
  oContexte.globalAlpha = 1;

  // oContexte.font = "60px Pacifico";
  // oContexte.fillStyle = "#E08747";
  // oContexte.textAlign = "center";
  // oContexte.fillText(sTitre, oCanvasHTML.width / 2, oCanvasHTML.height / 2);
  
  oContexte.fillStyle = "#E08747";

  oContexte.font = "30px Pacifico";
  oContexte.fillText("Cliquez pour commencer", oCanvasHTML.width / 2, oCanvasHTML.height / 2 + 90);
}