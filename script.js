const text =
  "Did you know? Your body can begin healing within minutes of taking the right medication.";

const url = window.location.href;

// Native Share
document.getElementById("shareBtn").onclick = async () => {
  if (navigator.share) {
    await navigator.share({
      title: "Did You Know?",
      text,
      url
    });
  } else {
    alert("Sharing not supported on this device");
  }
};

// WhatsApp Share
document.getElementById("whatsappBtn").href =
  `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;

// Download as Image (Canvas)
document.getElementById("downloadBtn").onclick = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 800;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#000";
  ctx.font = "bold 48px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Did You Know?", 400, 200);

  ctx.font = "32px Arial";
  wrapText(
    ctx,
    "Your body can begin healing within minutes of taking the right medication.",
    400,
    300,
    600,
    40
  );

  const link = document.createElement("a");
  link.download = "health-fact.png";
  link.href = canvas.toDataURL();
  link.click();
};

// Text wrapping helper
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}
