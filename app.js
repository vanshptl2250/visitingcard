(() => {
  'use strict';

  // Verified 57x57 QR matrix (EC level M) for:
  // https://www.google.com/maps/dir//Tisha+Auto+Garage,+Jahangir+Pura,+Surat,+Gujarat+395005/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x3be04df796acdee9:0x20e00d6c0e2c3b70?entry=s&ved=1t:269504&ictx=111
  const QR_ROWS = [
    '111111100000011111010010110000101101100001101111001111111',
    '100000100010011001001001111100000010110100011101001000001',
    '101110101101110000010001100010000101000011101111001011101',
    '101110101010000001110001011001011011111100110101001011101',
    '101110101111000101001110101111101101010101111001001011101',
    '100000101001111010101011001000111010101000011110001000001',
    '111111101010101010101010101010101010101010101010101111111',
    '000000001001101101011110111000101101010010111001100000000',
    '101111100100110110000011011111110001110100000010001111100',
    '111101011100010100011101101001111101110000100001110110101',
    '110111110100101011011101110110111000111011001011101000100',
    '101010010011111010110000100101001100100011011111110110111',
    '000101111000111111100101111011110101010001100010001001011',
    '010101000010101000000000100110110000000100100000100101101',
    '101001111011001110110001110011000011001101001101111000110',
    '100000001011000011100010100011101000010111011101000111110',
    '101101110111110100100010010001100001101001000000011000011',
    '001011010100101001110011100111100000010111110100100110111',
    '001001111110101101010110011100011010101010000010111101100',
    '101001001110101110000101110010111100011101101001000011110',
    '110101101111111101010100001001110000101011010001010001011',
    '100011011000100100110001100000110000011111110101110100001',
    '100011101001010110110010001101101110100010000011001100110',
    '101010001100110011111010110111010101111111001001000011100',
    '100101101101111110111011001001000011111001110111010101010',
    '100001000000010001111000100110110001010100111000110110011',
    '001011111001111010010001001111100110001101010110111111000',
    '011010001001011110101010001000111010000110111000100011110',
    '101010101111110101011000101010100111101000110010101010110',
    '100010001101001010001101111000100011110001100000100010101',
    '101111111000100111001101011111100101001100010010111110110',
    '100000000100010100000010011110011101100000111111011100100',
    '011100110000001000110110101111100010110001110110100011010',
    '011010001110100111010101001001010101100010100000010101111',
    '100111110100000010000100011101100110111111000110010000001',
    '101000011001101110101111011001001101000111101001101110100',
    '010011100010101101010111011000100110111101000100001111000',
    '110111000000111100001101110101100001100001101000110001111',
    '000100111011110010000100001000110111111000010110100010100',
    '011111011101011111111111110100001011000100001111111010100',
    '000110100111101010111000000011010000110101110000001011010',
    '001100011010000011010001100000000101100001100100001001111',
    '101011100000101001000111011101110011110101001010100000100',
    '111110001010001010111110100001000100011011101111101101100',
    '010101110111000000111010000011011110110101110000010011000',
    '000110011111010111010010101100001100100100101001011001111',
    '101001100110000101011010111001011011001100011111010101000',
    '111110010010011000100111111100111100000011111001101001110',
    '000000110011010000001100001111100001110101110010111110001',
    '000000001011011110111100101000111101000000111101100011111',
    '111111100001000110010011101010110001001101000110101011110',
    '100000101111010101001110101000101010110110111101100010110',
    '101110101000001000101011101111100011000101100000111110010',
    '101110101001010111111000111111001000010110101000010011100',
    '101110101001010110101001100001000111001101001111100101000',
    '100000100111000111001000111001111100000111011011010110100',
    '111111101000100011100100000001110001100000100000101111010',
  ];

  const qrPathEl = document.getElementById('qrPath');
  const cardTilt = document.getElementById('cardTilt');
  const cardFlipper = document.getElementById('cardFlipper');
  const cardFront = document.getElementById('cardFront');
  const cardBack = document.getElementById('cardBack');
  const toBackBtn = document.getElementById('toBackBtn');
  const toFrontBtn = document.getElementById('toFrontBtn');
  const qrLink = document.getElementById('qrLink');
  const phoneLink = document.getElementById('phoneLink');
  const downloadBtn = document.getElementById('downloadBtn');

  // Render crisp SVG QR path from QR_ROWS
  if (qrPathEl) {
    const parts = [];
    for (let r = 0; r < QR_ROWS.length; r++) {
      const row = QR_ROWS[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          parts.push(`M${c} ${r}h1v1h-1z`);
        }
      }
    }
    qrPathEl.setAttribute('d', parts.join(''));
  }

  // Flip state management + focus/accessibility syncing
  let isFlipped = false;

  function setFlipped(nextFlipped) {
    isFlipped = Boolean(nextFlipped);
    cardFlipper.classList.toggle('is-flipped', isFlipped);
    cardFront.setAttribute('aria-hidden', String(isFlipped));
    cardBack.setAttribute('aria-hidden', String(!isFlipped));

    toBackBtn.tabIndex = isFlipped ? -1 : 0;
    toFrontBtn.tabIndex = isFlipped ? 0 : -1;
    qrLink.tabIndex = isFlipped ? 0 : -1;
    phoneLink.tabIndex = isFlipped ? 0 : -1;
  }

  toBackBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    setFlipped(true);
    window.setTimeout(() => toFrontBtn.focus({ preventScroll: true }), 180);
  });

  toFrontBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    setFlipped(false);
    window.setTimeout(() => toBackBtn.focus({ preventScroll: true }), 180);
  });

  // Prevent link clicks on the back from triggering card flip
  qrLink.addEventListener('click', (event) => event.stopPropagation());
  phoneLink.addEventListener('click', (event) => event.stopPropagation());

  // Click anywhere on card surface (excluding interactive links/buttons) to flip
  cardFlipper.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    setFlipped(!isFlipped);
  });

  // Allow Escape to return to front face
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isFlipped) {
      setFlipped(false);
      toBackBtn.focus({ preventScroll: true });
    }
  });

  // Smooth spring-damped 3D pointer tilt via requestAnimationFrame
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  const MAX_TILT_DEG = 5.2;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let targetScale = 1;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let currentScale = 1;
  let sheenX = 50;
  let sheenY = 50;
  let targetSheenOpacity = 0;
  let currentSheenOpacity = 0;
  let rafId = null;

  function stepTilt() {
    const lerp = 0.14;
    currentTiltX += (targetTiltX - currentTiltX) * lerp;
    currentTiltY += (targetTiltY - currentTiltY) * lerp;
    currentScale += (targetScale - currentScale) * lerp;
    currentSheenOpacity += (targetSheenOpacity - currentSheenOpacity) * lerp;

    cardTilt.style.setProperty('--tilt-x', `${currentTiltX.toFixed(3)}deg`);
    cardTilt.style.setProperty('--tilt-y', `${currentTiltY.toFixed(3)}deg`);
    cardTilt.style.setProperty('--tilt-scale', currentScale.toFixed(4));
    cardTilt.style.setProperty('--sheen-x', `${sheenX.toFixed(2)}%`);
    cardTilt.style.setProperty('--sheen-y', `${sheenY.toFixed(2)}%`);
    cardTilt.style.setProperty('--sheen-opacity', currentSheenOpacity.toFixed(3));

    const settled =
      Math.abs(targetTiltX - currentTiltX) < 0.008 &&
      Math.abs(targetTiltY - currentTiltY) < 0.008 &&
      Math.abs(targetScale - currentScale) < 0.0004 &&
      Math.abs(targetSheenOpacity - currentSheenOpacity) < 0.004;

    if (!settled) {
      rafId = window.requestAnimationFrame(stepTilt);
    } else {
      currentTiltX = targetTiltX;
      currentTiltY = targetTiltY;
      currentScale = targetScale;
      currentSheenOpacity = targetSheenOpacity;
      cardTilt.style.setProperty('--tilt-x', `${currentTiltX}deg`);
      cardTilt.style.setProperty('--tilt-y', `${currentTiltY}deg`);
      cardTilt.style.setProperty('--tilt-scale', `${currentScale}`);
      cardTilt.style.setProperty('--sheen-opacity', `${currentSheenOpacity}`);
      rafId = null;
    }
  }

  function ensureTiltLoop() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(stepTilt);
    }
  }

  cardTilt.addEventListener('pointermove', (event) => {
    if (reduceMotionQuery.matches || !finePointerQuery.matches || event.pointerType !== 'mouse') {
      return;
    }
    const rect = cardTilt.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

    targetTiltY = nx * MAX_TILT_DEG;
    targetTiltX = -ny * MAX_TILT_DEG;
    targetScale = 1.014;
    sheenX = ((nx + 1) * 50);
    sheenY = ((ny + 1) * 50);
    targetSheenOpacity = 1;
    ensureTiltLoop();
  });

  cardTilt.addEventListener('pointerleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
    targetScale = 1;
    targetSheenOpacity = 0;
    ensureTiltLoop();
  });

  // High-DPI PNG Download Card Export (Front + Back stacked cleanly)
  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawCardBase(ctx, x, y, w, h) {
    const radius = w * 0.03715;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.82)';
    ctx.shadowBlur = w * 0.08;
    ctx.shadowOffsetY = h * 0.06;
    roundedRectPath(ctx, x, y, w, h, radius);
    ctx.fillStyle = '#14171d';
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundedRectPath(ctx, x, y, w, h, radius);
    ctx.clip();

    const grad = ctx.createLinearGradient(x, y, x + w * 0.55, y + h);
    grad.addColorStop(0, '#232730');
    grad.addColorStop(0.52, '#14171d');
    grad.addColorStop(1, '#0b0c10');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Subtle matte carbon diagonal sheen + organic grain
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 2;
    for (let d = -h; d < w + h; d += 10) {
      ctx.beginPath();
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d - h, y + h);
      ctx.stroke();
    }

    let seed = 0x54697368;
    const rand = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
    for (let i = 0; i < 4500; i++) {
      ctx.fillRect(x + rand() * w, y + rand() * h, 1.4, 1.4);
    }

    // Inner copper-orange rim highlight
    roundedRectPath(ctx, x + 0.75, y + 0.75, w - 1.5, h - 1.5, radius);
    ctx.strokeStyle = 'rgba(255, 138, 61, 0.30)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + radius, y + 1.5);
    ctx.lineTo(x + w - radius, y + 1.5);
    ctx.strokeStyle = 'rgba(255, 165, 102, 0.44)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawBrandEmblem(ctx, cx, cy, emblemWidth) {
    const scale = emblemWidth / 120;
    ctx.save();
    ctx.translate(cx - 60 * scale, cy - 24 * scale);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#ff8a3d';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Rear and front wheels
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(30, 34, 9.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(90, 34, 9.2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(30, 34, 2.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(90, 34, 2.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Front fork, handlebar, and headlamp
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(90, 34);
    ctx.lineTo(77, 10.5);
    ctx.lineTo(70.5, 9.5);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 15.5);
    ctx.lineTo(86, 15);
    ctx.stroke();

    // Sculpted tail, seat, and fuel tank
    ctx.lineWidth = 2.15;
    ctx.beginPath();
    ctx.moveTo(21, 21.5);
    ctx.lineTo(36, 22.5);
    ctx.bezierCurveTo(42, 23, 47, 22.5, 52, 19.5);
    ctx.bezierCurveTo(57.5, 16, 64, 14.5, 71, 15.5);
    ctx.lineTo(78, 17.5);
    ctx.stroke();

    // Frame, engine block, and exhaust line
    ctx.globalAlpha = 0.92;
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(30, 34);
    ctx.lineTo(51, 32.5);
    ctx.lineTo(67, 28);
    ctx.lineTo(75, 18);
    ctx.stroke();

    ctx.globalAlpha = 0.78;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(52, 21);
    ctx.lineTo(48, 31.5);
    ctx.moveTo(63, 32.5);
    ctx.lineTo(23, 30);
    ctx.stroke();
    ctx.restore();
  }

  function drawTrackedText(ctx, text, x, y, tracking, align) {
    const widths = Array.from(text).map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * (text.length - 1);
    let curX = x;
    if (align === 'center') curX = x - totalW / 2;
    else if (align === 'right') curX = x - totalW;
    ctx.save();
    ctx.textAlign = 'left';
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], curX, y);
      curX += widths[i] + tracking;
    }
    ctx.restore();
  }

  function drawBrandLockup(ctx, cx, cy, w, scaleFactor) {
    const emblemW = w * 0.235 * scaleFactor;
    drawBrandEmblem(ctx, cx, cy - w * 0.115 * scaleFactor, emblemW);

    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    const titleSize = Math.round(w * 0.175 * scaleFactor);
    ctx.font = `400 ${titleSize}px "Great Vibes", Georgia, cursive`;
    ctx.fillText('Tisha', cx, cy + w * 0.015 * scaleFactor);

    ctx.fillStyle = '#ff8a3d';
    const subSize = Math.round(w * 0.027 * scaleFactor);
    ctx.font = `700 ${subSize}px "Cinzel", Georgia, serif`;
    drawTrackedText(ctx, 'AUTO GARAGE', cx, cy + w * 0.105 * scaleFactor, subSize * 0.36, 'center');
    ctx.restore();
  }

  async function downloadCardPng() {
    downloadBtn.disabled = true;
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const cardW = 1100;
      const cardH = Math.round(cardW * (53.98 / 85.6));
      const padX = 96;
      const padY = 90;
      const gapY = 56;
      const canvasW = cardW + padX * 2;
      const canvasH = cardH * 2 + padY * 2 + gapY;

      const canvas = document.createElement('canvas');
      canvas.width = canvasW;
      canvas.height = canvasH;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#060709';
      ctx.fillRect(0, 0, canvasW, canvasH);

      // --- FRONT CARD ---
      const fx = padX;
      const fy = padY;
      drawCardBase(ctx, fx, fy, cardW, cardH);

      // Top-right caption (GARAGE · SURAT)
      ctx.save();
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(255, 149, 77, 0.88)';
      const capSize = Math.round(cardW * 0.0275);
      ctx.font = `600 ${capSize}px "Cinzel", Georgia, serif`;
      drawTrackedText(ctx, 'GARAGE · SURAT', fx + cardW * 0.93, fy + cardW * 0.054, capSize * 0.16, 'right');
      ctx.restore();

      // Center logo
      drawBrandLockup(ctx, fx + cardW / 2, fy + cardH * 0.47, cardW, 1);

      // Bottom-left name
      ctx.save();
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#ffffff';
      const nameSize = Math.round(cardW * 0.055);
      ctx.font = `700 ${nameSize}px "Cinzel", Georgia, serif`;
      drawTrackedText(ctx, 'NIPUL PATEL', fx + cardW * 0.07, fy + cardH - cardW * 0.054, nameSize * 0.08, 'left');
      ctx.restore();

      // --- BACK CARD ---
      const bx = padX;
      const by = padY + cardH + gapY;
      drawCardBase(ctx, bx, by, cardW, cardH);

      // NFC waves top-right
      ctx.save();
      const nfcS = (cardW * 0.06) / 24;
      ctx.translate(bx + cardW - cardW * 0.054 - cardW * 0.06, by + cardW * 0.046);
      ctx.scale(nfcS, nfcS);
      ctx.strokeStyle = '#ff944d';
      ctx.lineWidth = 1.75;
      ctx.lineCap = 'round';
      [
        'M8.5 10a3.2 3.2 0 0 1 0 4',
        'M11.75 7.5a6.6 6.6 0 0 1 0 9',
        'M15 5a10 10 0 0 1 0 14',
      ].forEach((d) => {
        ctx.stroke(new Path2D(d));
      });
      ctx.restore();

      // QR tile top-left
      const qrTileSize = cardW * 0.265;
      const qrPad = cardW * 0.014;
      const qrX = bx + cardW * 0.062;
      const qrY = by + cardW * 0.048;
      ctx.save();
      roundedRectPath(ctx, qrX, qrY, qrTileSize, qrTileSize, cardW * 0.022);
      ctx.fillStyle = '#f9fafb';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 138, 61, 0.48)';
      ctx.lineWidth = 2;
      ctx.stroke();

      const matrixN = QR_ROWS.length;
      const innerSize = qrTileSize - qrPad * 2;
      const mod = innerSize / matrixN;
      ctx.fillStyle = '#0b0c0f';
      for (let r = 0; r < matrixN; r++) {
        const row = QR_ROWS[r];
        for (let c = 0; c < matrixN; c++) {
          if (row[c] === '1') {
            ctx.fillRect(
              qrX + qrPad + c * mod,
              qrY + qrPad + r * mod,
              Math.ceil(mod * 100) / 100,
              Math.ceil(mod * 100) / 100,
            );
          }
        }
      }
      ctx.restore();

      // Back right brand lockup
      const logoAreaLeft = qrX + qrTileSize + cardW * 0.04;
      const logoAreaRight = bx + cardW - cardW * 0.102;
      drawBrandLockup(
        ctx,
        (logoAreaLeft + logoAreaRight) / 2,
        qrY + qrTileSize / 2,
        cardW,
        0.74,
      );

      // Bottom-left phone contact
      const phoneY = by + cardH - cardW * 0.056;
      const iconSize = cardW * 0.0425;
      const iconX = bx + cardW * 0.062;
      ctx.save();
      ctx.translate(iconX, phoneY - iconSize * 0.88);
      ctx.scale(iconSize / 24, iconSize / 24);
      ctx.strokeStyle = '#ff8a3d';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke(
        new Path2D(
          'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
        ),
      );
      ctx.restore();

      ctx.save();
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#ffffff';
      const phoneSize = Math.round(cardW * 0.04);
      ctx.font = `600 ${phoneSize}px "Plus Jakarta Sans", sans-serif`;
      drawTrackedText(ctx, '+91 98791 93602', iconX + iconSize + cardW * 0.021, phoneY, phoneSize * 0.02, 'left');
      ctx.restore();

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'nipul-patel-tisha-auto-garage-card.png';
      link.href = pngUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      downloadBtn.disabled = false;
    }
  }

  downloadBtn.addEventListener('click', downloadCardPng);
})();
