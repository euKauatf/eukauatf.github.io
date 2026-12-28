type Pincel = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

interface Pose {
  x: number;
  y: number;
  giro: number;
  tamanho: number;
}

/** O mesmo grão do logo, desenhado em canvas. */
export function desenharGrao(
  pincel: Pincel,
  { x, y, giro, tamanho }: Pose,
  cores: { grao: string; risco: string },
) {
  pincel.save();
  pincel.translate(x, y);
  pincel.rotate(giro);
  pincel.scale(tamanho, tamanho);
  pincel.beginPath();
  pincel.ellipse(0, 0, 10, 14, 0, 0, Math.PI * 2);
  pincel.fillStyle = cores.grao;
  pincel.fill();
  pincel.beginPath();
  pincel.moveTo(0, -13);
  pincel.bezierCurveTo(5, -7, -5, 5, 0, 13);
  pincel.strokeStyle = cores.risco;
  pincel.lineWidth = 2.4;
  pincel.lineCap = "round";
  pincel.stroke();
  pincel.restore();
}
