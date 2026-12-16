import * as THREE from "three";

function drawLayerIcon(ctx, layerId, cx, cy, size, accentColor) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = accentColor;
  ctx.fillStyle = accentColor;
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (layerId === "interface") {
    // React orbital atom rings
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.88, size * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (layerId === "api") {
    // Hexagonal Node / Express API gateway
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 - Math.PI / 6;
      const x = Math.cos(angle) * size * 0.78;
      const y = Math.sin(angle) * size * 0.78;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.font = "700 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("{ }", 0, 2);
  } else if (layerId === "data") {
    // MySQL 3-tier database cylinder
    const w = size * 0.72;
    const h = size * 0.24;
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.42, w, h, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-w, -size * 0.42);
    ctx.lineTo(-w, size * 0.42);
    ctx.ellipse(0, size * 0.42, w, h, 0, Math.PI, 0, true);
    ctx.lineTo(w, -size * 0.42);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, w, h, 0, 0, Math.PI);
    ctx.stroke();
  } else {
    // Firebase multi-channel signal beacon
    ctx.beginPath();
    ctx.arc(0, size * 0.28, size * 0.16, 0, Math.PI * 2);
    ctx.fill();

    for (const r of [0.45, 0.75]) {
      ctx.beginPath();
      ctx.arc(0, size * 0.28, size * r, -Math.PI * 0.82, -Math.PI * 0.18);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-size * 0.42, size * 0.62);
    ctx.lineTo(size * 0.42, size * 0.62);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Generates a high-DPI CanvasTexture faceplate for one glass slab in The Stack.
 */
export function createLayerFaceTexture(layer) {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const textPrimary = "#E8F0F4";
  const textMuted = "#A3B7C6";
  const teal = "#2BB3B8";
  const amber = "#FFB454";
  const hairline = "rgba(232, 240, 244, 0.2)";

  ctx.clearRect(0, 0, width, height);

  // Subtle etched architectural grid & circuit traces
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Corner brackets
  ctx.strokeStyle = teal;
  ctx.lineWidth = 4;
  const b = 34;
  const corners = [
    [36, 36, 1, 1],
    [width - 36, 36, -1, 1],
    [36, height - 36, 1, -1],
    [width - 36, height - 36, -1, -1],
  ];
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * b);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * b, y);
    ctx.stroke();
  }

  // Layer index badge
  ctx.fillStyle = amber;
  ctx.font = "700 34px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(`LAYER ${layer.index}`, 84, 86);

  // Vector icon on top-right
  drawLayerIcon(ctx, layer.id, width - 165, 165, 66, teal);

  // Horizontal divider trace
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 286);
  ctx.lineTo(width - 84, 286);
  ctx.stroke();

  // Main layer name
  ctx.fillStyle = textPrimary;
  ctx.font = "800 84px sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(layer.name.toUpperCase(), 84, 332);

  // Tech stack badge text
  ctx.fillStyle = teal;
  ctx.font = "600 42px monospace";
  ctx.fillText(layer.tech, 84, 444);

  // Status trace footer
  ctx.fillStyle = textMuted;
  ctx.font = "500 26px monospace";
  ctx.fillText("STATUS // ACTIVE", 84, height - 110);

  ctx.fillStyle = amber;
  ctx.beginPath();
  ctx.arc(width - 108, height - 96, 9, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Draws the DOM <h1> glyph silhouette onto a viewport-matched CanvasTexture
 * so a depth-only mesh at z = 0 occludes 3D layers passing behind the letters
 * while letting layers at z > 0 render in front.
 */
export function createHeadingOccluderTexture(headingEl, containerEl) {
  if (!headingEl || !containerEl) return null;

  const containerRect = containerEl.getBoundingClientRect();
  if (containerRect.width < 10 || containerRect.height < 10) return null;

  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(containerRect.width * scale);
  canvas.height = Math.round(containerRect.height * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(scale, scale);
  ctx.clearRect(0, 0, containerRect.width, containerRect.height);

  const lineSpans = headingEl.querySelectorAll("[data-occlude-line]");
  const targets = lineSpans.length > 0 ? Array.from(lineSpans) : [headingEl];

  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    const fontSize = parseFloat(style.fontSize) || 64;
    const fontWeight = style.fontWeight || "800";
    const fontFamily = style.fontFamily || "sans-serif";
    const letterSpacing = parseFloat(style.letterSpacing);
    const text = (el.textContent || "").trim();
    if (!text) continue;

    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    if (!Number.isNaN(letterSpacing) && "letterSpacing" in ctx) {
      ctx.letterSpacing = `${letterSpacing}px`;
    }

    const x = rect.left - containerRect.left;
    const y = rect.top - containerRect.top;
    // Slight vertical optical nudge matching DOM line box top
    ctx.fillText(text, x, y + fontSize * 0.04);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
