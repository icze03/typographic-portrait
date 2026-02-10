const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const img = new Image();
img.src = "portrait.jpg"; // ← your uploaded image

const text =
  "I wish you were here right now I can't fight this feeling ";

const fontSize = 8;   // smaller = more detail
const lineHeight = 10;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  draw();
}

window.addEventListener("resize", resizeCanvas);

img.onload = () => {
  resizeCanvas();
};

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw image offscreen
  const offCanvas = document.createElement("canvas");
  const offCtx = offCanvas.getContext("2d");

  offCanvas.width = canvas.width;
  offCanvas.height = canvas.height;

  offCtx.drawImage(img, 0, 0, offCanvas.width, offCanvas.height);
  const imgData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height).data;

  ctx.fillStyle = "#fff";
  ctx.font = `${fontSize}px serif`;

  let textIndex = 0;

  for (let y = 0; y < canvas.height; y += lineHeight) {
    for (let x = 0; x < canvas.width; x += fontSize) {
      const index = (y * offCanvas.width + x) * 4;
      const r = imgData[index];
      const g = imgData[index + 1];
      const b = imgData[index + 2];

      // brightness calculation
      const brightness = (r + g + b) / 3;

      // map brightness to opacity
      const alpha = brightness / 255;

      if (alpha > 0.15) {
        ctx.globalAlpha = alpha;
        ctx.fillText(text[textIndex % text.length], x, y);
        textIndex++;
      }
    }
  }

  ctx.globalAlpha = 1;
}
