
// Canvas artwork adapted from Winter Wishes.
const ctx = document.querySelector('#tree-canvas').getContext('2d');
const garlandLights = [];
const treeRandom = ((seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
})(20261225);
const between = (a, b) => a + (b - a) * treeRandom();
function setGradientStops(gradient, midpoint, start, middle, end) {
  gradient.addColorStop(0, start);
  gradient.addColorStop(midpoint, middle);
  gradient.addColorStop(1, end);
}

function shapeWidth(y) {
  const t = Math.max(0, Math.min(1, (y - 100) / 552));
  return 23 + 245 * t + 16 * Math.sin(t * Math.PI * 10);
}
function paintTree() {
  ctx.clearRect(0, 0, 650, 750);
  // Soft snow drift and shadows
  let g = ctx.createRadialGradient(325, 690, 5, 325, 690, 282);
  setGradientStops(g, 0.55, 'rgba(215,230,214,.20)', 'rgba(174,212,184,.09)', 'rgba(145,192,167,0)');
  ctx.save();
  ctx.scale(1, 0.23);
  ctx.translate(0, 690 / 0.23 - 690);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(325, 690, 285, 250, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  let trunk = ctx.createLinearGradient(309, 0, 342, 0);
  setGradientStops(trunk, 0.45, '#422d1e', '#836044', '#35291f');
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(302, 688);
  ctx.lineTo(313, 565);
  ctx.lineTo(336, 565);
  ctx.lineTo(347, 688);
  ctx.ellipse(325, 688, 22, 6, 0, 0, Math.PI);
  ctx.fill();
  // Deep layered branch silhouettes with irregular tips.
  for (let tier = 0; tier < 11; tier++) {
    const top = 94 + tier * 43,
      base = top + 119,
      width = shapeWidth(Math.min(652, top + 90));
    const gradient = ctx.createLinearGradient(325 - width, top, 325 + width, base);
    setGradientStops(gradient, 0.45, tier % 2 ? '#1a4f38' : '#215942', '#32674c', '#092c24');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(325 + between(-8, 8), top);
    for (let i = 0; i <= 16; i++) {
      const f = i / 16;
      const x = 325 - width * f;
      const y = top + (base - top) * Math.pow(f, 0.68) + between(-12, 11);
      ctx.lineTo(x, y);
    }
    ctx.quadraticCurveTo(325 - width * 0.7, base + 10, 325, base - 3);
    ctx.quadraticCurveTo(325 + width * 0.7, base + 7, 325 + width, base - 1);
    for (let i = 16; i >= 0; i--) {
      const f = i / 16;
      const x = 325 + width * f;
      const y = top + (base - top) * Math.pow(f, 0.65) + between(-11, 9);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  // Realistic sprays of fine pine needles, arranged from back to front.
  const greens = [
    '#173b2b', '#1b4a34', '#285a3e', '#31684a', '#3e7952',
    '#45845b', '#245840', '#4d8b62', '#6b956d', '#153b2c'
  ];
  const needleColor = () => greens[Math.floor(treeRandom() * greens.length)];
  for (let y = 112; y < 662; y += 10) {
    const w = shapeWidth(y) * 0.96;
    for (let i = 0; i < 36; i++) {
      const f = between(-1, 1),
        x = 325 + w * f,
        sy = y + between(-9, 9),
        sign = f < 0 ? -1 : 1;
      const length = between(11, 29) * (1 + Math.abs(f) * 0.45),
        dx = sign * length,
        dy = between(4, 17);
      ctx.strokeStyle = needleColor();
      ctx.globalAlpha = between(0.45, 0.92);
      ctx.lineWidth = between(0.6, 1.65);
      ctx.beginPath();
      ctx.moveTo(x, sy);
      ctx.quadraticCurveTo(x + dx * 0.45, sy + dy * 0.18, x + dx, sy + dy);
      ctx.stroke();
      for (let j = 0; j < 6; j++) {
        const k = j / 6,
          bx = x + dx * k,
          by = sy + dy * k;
        const l = between(4, 13);
        ctx.strokeStyle = needleColor();
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + sign * l, by - between(1, 9));
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + sign * l * 0.75, by + between(4, 12));
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
  // Light dusting of soft snow along a handful of branch rims.
  for (let i = 0; i < 480; i++) {
    const y = between(125, 654),
      w = shapeWidth(y) * 0.97,
      x = 325 + between(-w, w);
    if (treeRandom() < 0.47) {
      ctx.fillStyle = 'rgba(223,235,209,' + between(0.05, 0.24) + ')';
      ctx.beginPath();
      ctx.ellipse(x, y, between(0.8, 2.8), between(0.45, 1.1), 0, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  // Warm fairy-light garlands draped diagonally.
  for (let k = 0; k < 7; k++) {
    const y = 180 + k * 68;
    const width = shapeWidth(y) * 0.83;
    const lamps = [];
    ctx.beginPath();
    for (let j = 0; j <= 60; j++) {
      const f = j / 60;
      const x = 325 - width + 2 * width * f;
      const height = y + Math.sin(Math.PI * f) * 19 + 15 * (f - 0.5);
      ctx.lineTo(x, height);
      if (j % 4 !== 3) continue;
      const lampY = height + between(-2, 3);
      const idleColor = treeRandom() > 0.2 ? '#ffe5a0' : '#fff7da';
      lamps.push({ x, y: lampY, idleColor, radius: between(1.6, 2.8) });
    }
    ctx.strokeStyle = '#b6a86935';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    garlandLights.push(lamps);
  }
  for (let i = 0; i < 34; i++) {
    const y = between(135, 640),
      w = shapeWidth(y) * 0.8,
      x = 325 + between(-w, w),
      g = ctx.createRadialGradient(x, y, 0, x, y, 9);
    setGradientStops(g, 0.2, '#fff5bd', '#ffe09188', '#ffe09100');
    ctx.fillStyle = g;
    ctx.fillRect(x - 9, y - 9, 18, 18);
  }
}
paintTree();

function makeLightGlow(rgb) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const context = sprite.getContext('2d');
  const glow = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  setGradientStops(glow, 0.25, 'rgba(' + rgb + ', .95)', 'rgba(' + rgb + ', .55)', 'rgba(' + rgb + ', 0)');
  context.fillStyle = glow;
  context.fillRect(0, 0, 64, 64);
  return sprite;
}

function createTreeDecorations(canvas) {
  const context = canvas.getContext('2d');
  const warm = makeLightGlow('255, 192, 94');
  const colors = [
    ['#d4efff', '130, 209, 255'],
    ['#ded2ff', '171, 133, 255'],
    ['#b6ffe2', '88, 244, 172'],
    ['#dcffd1', '153, 251, 125'],
    ['#fff0b0', '255, 192, 77'],
    ['#ffd6a7', '255, 155, 85'],
    ['#ffc2c9', '255, 111, 135'],
  ].map(([color, rgb]) => ({ color, glow: makeLightGlow(rgb) }));
  const presents = [
    [198, 698, 58, 47, '#a23e3b', '#e2bd78', -0.08],
    [438, 698, 57, 40, '#a88446', '#e7d59d', 0.06],
    [244, 714, 40, 31, '#577b63', '#ddc797', 0.06],
    [397, 715, 49, 37, '#ae5248', '#e9ca84', -0.04],
  ];

  function lightStar(energy) {
    const glowSize = 64 + 38 * energy;
    context.globalAlpha = 0.64 + 0.36 * energy;
    context.drawImage(warm, 325 - glowSize, 78 - glowSize, glowSize * 2, glowSize * 2);
    context.globalAlpha = 1;
    context.save();
    context.translate(325, 78);
    const scale = 1 + 0.24 * energy;
    context.scale(scale, scale);
    const gold = context.createLinearGradient(-25, -24, 22, 28);
    setGradientStops(gold, 0.4, '#fff7ce', '#f1d685', '#b58134');
    context.beginPath();
    for (let point = 0; point < 10; point++) {
      const angle = -Math.PI / 2 + (point * Math.PI) / 5;
      const radius = point % 2 ? 13 : 31;
      context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    context.closePath();
    context.fillStyle = gold;
    context.shadowBlur = 12 + 25 * energy;
    context.shadowColor = '#ffe286';
    context.fill();
    context.strokeStyle = '#e7c472';
    context.lineWidth = 1;
    context.stroke();
    context.restore();
  }

  function drawPresent([x, y, w, h, color, ribbon, rotation], hop, direction) {
    context.save();
    context.fillStyle = 'rgba(5, 16, 11, .36)';
    context.beginPath();
    context.ellipse(x + 2, y + 3, w * 0.56, 5, 0, 0, Math.PI * 2);
    context.fill();
    context.translate(x, y - hop);
    context.rotate(rotation + direction * hop * 0.004);
    context.fillStyle = color;
    context.fillRect(-w / 2, -h, w, h);
    context.fillStyle = '#0002';
    context.fillRect(w * 0.25, -h, w * 0.25, h);
    context.fillStyle = ribbon;
    context.fillRect(-w * 0.07, -h, w * 0.14, h);
    context.fillRect(-w / 2, -h * 0.65, w, h * 0.16);
    context.strokeStyle = ribbon;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(0, -h);
    context.bezierCurveTo(-w * 0.42, -h - 20, -w * 0.38, -h - 5, 0, -h);
    context.bezierCurveTo(w * 0.42, -h - 20, w * 0.38, -h - 5, 0, -h);
    context.stroke();
    context.restore();
  }

  return function drawDecorations(levels, pulse, elapsed, time, motion) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const [row, lamps] of garlandLights.entries()) {
      const band = (garlandLights.length - 1 - row) * 5;
      const energy =
        motion * Math.min(1, Math.max(levels[band], levels[band + 1]) * 1.16 + pulse * 0.68);
      const { color, glow } = colors[row];
      lamps.forEach(({ x, y, radius, idleColor }, index) => {
        const wave = 0.68 + 0.32 * Math.cos(index * 0.7 - time * 8 + row * 0.8);
        const intensity = energy * wave;
        const size = 11 + 18 * intensity;
        context.globalAlpha = 0.74;
        context.drawImage(warm, x - 11, y - 11, 22, 22);
        if (intensity > 0.02) {
          context.globalAlpha = intensity;
          context.drawImage(glow, x - size, y - size, size * 2, size * 2);
        }
        context.globalAlpha = 1;
        context.fillStyle = intensity > 0.29 ? color : idleColor;
        context.beginPath();
        context.arc(x, y, radius + 2.7 * intensity, 0, Math.PI * 2);
        context.fill();
      });
    }
    const treble = Math.max(levels[20], levels[24], levels[29], levels[34]);
    lightStar(motion * Math.min(1, treble * 0.85 + pulse * 0.76));
    for (const [index, present] of presents.entries()) {
      const phase = Math.min(1, Math.max(0, (elapsed - index * 0.032) / 0.31));
      const hop = motion * Math.sin(Math.PI * phase) * Math.min(1, pulse * 1.8 + levels[2]) * 49;
      drawPresent(present, hop, index % 2 ? 1 : -1);
    }
  };
}

// Keyboard layout and canvas rendering adapted from Keybed.
function createKeybed(canvas) {
  const ctx = canvas.getContext('2d');
  const keyboardRows = [
    ['CTRL', 'WIN', 'ALT', 'SPACE', 'ALT', 'FN', '←', '↓', '→'],
    ['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHIFT'],
    ['CAPS', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', 'ENTER'],
    ['TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
    ['ESC', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '=', 'DEL'],
  ];

  // Lay out the keyboard once. Only the height of each key changes during playback.
  const keys = [];
  keyboardRows.forEach((row, rowIndex) => {
    const widths = row.map((label) => {
      if (label === 'SPACE') return 5;
      return label.length === 1 ? 1 : 1.45;
    });
    const unit = 14 / widths.reduce((sum, width) => sum + width, 0);
    let x = -7;
    row.forEach((label, column) => {
      keys.push({
        label,
        x,
        width: widths[column] * unit - 0.09,
        z: rowIndex * 0.94 - 2.32,
        bin: Math.round(2 ** (1 + (8 * (x + 7)) / 14)),
        response: 0.65 + 0.35 * Math.cos(rowIndex * 1.8 + column),
        lift: 0,
      });
      x += widths[column] * unit;
    });
  });

  // Each palette gives the top, front and side colors.
  const stemColors = ['#888078', '#514b45', '#252320'];
  const keyColors = ['#e6dfce', '#afa594', '#81796c'];
  const litColors = ['#fff1bf', '#dd9c52', '#a06f39'];

  function drawKeyboard(levelForBin, index, progress, elapsed, moving, bounce, accentColor) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const d = Math.min(devicePixelRatio, 2);
    const width = Math.round(w * d);
    const height = Math.round(h * d);
    if (!width || !height) return;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, w, h);
    let scale = Math.min(w / 18, h / 10.8),
      projectPoint = (x, z, y) => [
        w * 0.5 + scale * (x - 0.47 * z),
        h * 0.52 + scale * (-0.32 * x - 0.75 * z - y),
      ];
    function fillPolygon(v, color) {
      ctx.beginPath();
      v.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }
    function box(x, z, a, b, y, depth, top, front, side, inset = 0) {
      let corners = (Y, I) => [
          projectPoint(x + I, z + I, Y),
          projectPoint(x + a - I, z + I, Y),
          projectPoint(x + a - I, z + b - I, Y),
          projectPoint(x + I, z + b - I, Y),
        ],
        v = corners(y, inset),
        q = corners(y - depth, 0);
      fillPolygon([v[0], v[1], q[1], q[0]], front);
      fillPolygon([v[1], v[2], q[2], q[1]], side);
      fillPolygon(v, top);
    }
    ctx.save();
    ctx.shadowColor = '#382a20';
    ctx.shadowBlur = scale * 0.34;
    ctx.shadowOffsetY = scale * 0.24;
    box(-7.38, -2.65, 14.8, 5.3, -0.05, 0.45, '#47433d', '#272624', '#36332f');
    ctx.restore();
    box(-7.2, -2.48, 14.44, 4.97, 0, 0.1, '#292927', '#514b40', '#383834');
    for (const key of keys) {
      const volume = levelForBin(key.bin);
      key.lift = volume ** 2 * key.response * (0.42 + bounce * 0.011);
    }
    let target = (n) => keys[(n * 11 + 19) % keys.length],
      current = target(index),
      next = target(index + 1),
      point = (k) => projectPoint(k.x + k.width / 2, k.z + 0.4, 0.4 + k.lift);
    for (let j = keys.length - 1; j >= 0; j--) {
      let { x, z, width, label, lift } = keys[j],
        hot = lift > 0.17 || (moving && keys[j] === current && progress < 0.22),
        base = 0.4 + lift;
      if (lift > 0.05) {
        const stem = base - 0.23;
        box(x + width * 0.35, z + 0.24, width * 0.3, 0.32, stem, stem, ...stemColors);
      }
      ctx.save();
      if (hot) {
        ctx.shadowColor = '#ffb649';
        ctx.shadowBlur = scale * 0.27;
      }
      const colors = hot ? litColors : keyColors;
      box(x, z, width, 0.84, base, 0.28, ...colors, 0.055);
      ctx.restore();
      let [tx, ty] = projectPoint(x + width * 0.45, z + 0.45, base);
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(-0.31);
      ctx.font = 'bold ' + Math.max(4, scale * 0.21) + 'px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#494239';
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }
    drawBall(point(current), point(next), progress, scale, elapsed, moving, bounce, accentColor);
  }

  function drawBall(from, to, progress, scale, elapsed, moving, bounce, accentColor) {
    const xBall = from[0] * (1 - progress) + to[0] * progress,
      ground = from[1] * (1 - progress) + to[1] * progress,
      air = 4 * progress * (1 - progress) * scale * (1.25 + bounce * 0.009),
      radius = scale * 0.25;
    let landingCompression = moving ? 0.12 * Math.max(0, 1 - elapsed / 0.085) : 0;
    ctx.save();
    ctx.translate(xBall, ground - air - radius * (1 - landingCompression));
    ctx.scale(1 + landingCompression, 1 - landingCompression);
    let metal = ctx.createRadialGradient(-radius * 0.38, -radius * 0.47, radius * 0.03, 0, 0, radius);
    metal.addColorStop(0, '#fffdfa');
    metal.addColorStop(0.16, '#ebefff');
    metal.addColorStop(0.44, '#8c9eb5');
    metal.addColorStop(0.57, '#53637c');
    metal.addColorStop(0.61, '#323748');
    metal.addColorStop(0.78, accentColor);
    metal.addColorStop(0.95, accentColor);
    metal.addColorStop(1, '#303745');
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return drawKeyboard;
}

const byId = (id) => document.getElementById(id);
// Paint a stable winter skyline only when the scene changes size.
function paintNight() {
  const sky = byId('winter');
  const width = sky.clientWidth;
  const height = sky.clientHeight;
  const pixelRatio = Math.min(devicePixelRatio, 2);
  sky.width = width * pixelRatio;
  sky.height = height * pixelRatio;
  const pen = sky.getContext('2d');
  pen.scale(pixelRatio, pixelRatio);
  let seed = 415;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const dusk = pen.createLinearGradient(0, 0, 0, height);
  dusk.addColorStop(0, '#091429');
  dusk.addColorStop(0.54, '#1c3458');
  dusk.addColorStop(0.82, '#577598');
  dusk.addColorStop(1, '#abbcd4');
  pen.fillStyle = dusk;
  pen.fillRect(0, 0, width, height);
  for (let i = 0; i < (width * height) / 3300; i++) {
    const x = random() * width;
    const y = random() * height;
    pen.fillStyle = 'rgba(245,248,255,' + (0.1 + 0.66 * random()) + ')';
    pen.beginPath();
    pen.arc(x, y, 0.4 + random() * 1.35, 0, Math.PI * 2);
    pen.fill();
    if (i % 17 === 0) {
      pen.fillRect(x - 4, y - 0.5, 8, 1);
      pen.fillRect(x - 0.5, y - 6, 1, 12);
    }
  }
  function pine(x, y, size) {
    pen.beginPath();
    pen.moveTo(x, y - size);
    for (const side of [-1, 1]) {
      for (let tier = 1; tier <= 9; tier++) {
        const step = (tier * size) / 10;
        const edge = x + side * step * (0.17 + random() * 0.13);
        pen.lineTo(edge, y - size + step);
        pen.lineTo(x + side * step * 0.1, y - size + step * 0.91);
      }
      pen.lineTo(x, y + 3);
      pen.closePath();
      pen.fill();
      pen.beginPath();
      pen.moveTo(x, y - size);
    }
  }
  ['#3c5a7d', '#263f61', '#142947', '#0c182c'].forEach((color, layer) => {
    pen.fillStyle = color;
    function ridge(x) {
      return (
        height * (0.76 + 0.062 * layer) +
        24 * Math.sin(x * 0.009 + layer * 2) -
        28 * Math.cos(x * 0.005 + layer)
      );
    }
    pen.beginPath();
    pen.moveTo(0, height);
    for (let x = 0; x <= width + 4; x += 4) pen.lineTo(x, ridge(x));
    pen.lineTo(width, height);
    pen.fill();
    for (let x = 0; x < width; x += 3 + random() * 8) {
      const edge = Math.pow(Math.abs((2 * x) / width - 1), 6);
      pine(x, ridge(x) - 1, (12 + random() * 42 + edge * random() * 180) * (1 + layer * 0.2));
    }
  });
  const shade = pen.createLinearGradient(0, height * 0.58, 0, height);
  setGradientStops(shade, 0.62, '#0c182c00', '#0c182ca6', '#0c182c');
  pen.fillStyle = shade;
  pen.fillRect(0, 0, width, height);
}
new ResizeObserver(paintNight).observe(byId('winter'));

// Wish storage and ornament placement
const stage = byId('stage');
const branches = byId('branches');
const wishList = byId('messages');
const writeDialog = byId('write-dialog');
const readDialog = byId('read-dialog');
const wishForm = byId('wish-form');
const audioStatus = byId('audio-status');
const seek = byId('seek');
const palette = {
  gold: { label: 'Gold', value: '#ffc66d' },
  rose: { label: 'Rose', value: '#ff7d8d' },
  mint: { label: 'Mint', value: '#87edba' },
  blue: { label: 'Ice blue', value: '#91d6ff' },
  lilac: { label: 'Lilac', value: '#c0a7ff' },
};
const slots = [
  [326, 164], [288, 227], [367, 246], [254, 300], [321, 284], [410, 318],
  [222, 367], [285, 394], [354, 362], [441, 399], [197, 466], [268, 467],
  [375, 454], [483, 487], [166, 530], [324, 519], [416, 540], [502, 562],
  [119, 601], [220, 604], [307, 608], [397, 610], [474, 618], [543, 620]
];
const starters = [
  { slot: 1, color: 'gold', message: 'More reasons to get together.', author: 'Sample wish' },
  { slot: 5, color: 'rose', message: 'A snow day with nowhere to be.', author: 'Sample wish' },
  { slot: 7, color: 'mint', message: 'Make something worth sharing.', author: 'Sample wish' },
  { slot: 12, color: 'blue', message: 'A little courage for the new year.', author: 'Sample wish' },
  { slot: 19, color: 'lilac', message: 'Good music on the way home.', author: 'Sample wish' },
];
const storeKey = 'wishlight.wishes.v1';
let wishes = starters;
let placing = false;
let selectedSlot = null;
let visibleBulbs = [];

try {
  const data = JSON.parse(localStorage.getItem(storeKey) || 'null');
  if (Array.isArray(data)) {
    wishes = data.filter(
      (wish) =>
        wish &&
        slots[wish.slot] &&
        Object.hasOwn(palette, wish.color) &&
        typeof wish.message === 'string' &&
        typeof wish.author === 'string',
    );
  }
} catch {
  byId('save-status').textContent = 'Browser storage is unavailable.';
}

function bulb(color) {
  const element = document.createElement('span');
  element.className = 'bulb';
  element.style.setProperty('--color', palette[color].value);
  element.setAttribute('aria-hidden', 'true');
  return element;
}

for (const [value, color] of Object.entries(palette)) {
  const label = document.createElement('label');
  label.title = color.label;
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'color';
  radio.value = value;
  radio.setAttribute('aria-label', color.label);
  radio.defaultChecked = value === 'gold';
  label.append(radio, bulb(value));
  byId('color-options').append(label);
}

function saveWishes() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(wishes));
    byId('save-status').textContent = 'Wishes are saved in this browser.';
  } catch {
    byId('save-status').textContent =
      'Browser storage is unavailable. Wishes last until you close this page.';
  }
}

function renderWishes() {
  branches.replaceChildren();
  wishList.replaceChildren();
  visibleBulbs = [];
  const occupied = new Map(wishes.map((wish) => [wish.slot, wish]));

  slots.forEach(([x, y], slot) => {
    const wish = occupied.get(slot);
    if (!wish && !placing) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = wish ? 'branch' : 'branch empty';
    button.dataset.slot = slot;
    button.style.left = x / 6.5 + '%';
    button.style.top = y / 7.5 + '%';

    if (wish) {
      const ornament = bulb(wish.color);
      button.append(ornament);
      button.setAttribute('aria-label', 'Read wish: ' + wish.message);
      button.addEventListener('click', () => openWish(wish));
      visibleBulbs.push({ element: ornament, band: Math.round(((x - 115) / 450) * 39) });
    } else {
      button.setAttribute('aria-label', 'Hang a wish at spot ' + (slot + 1));
      button.addEventListener('click', () => {
        selectedSlot = slot;
        wishForm.reset();
        writeDialog.showModal();
      });
    }
    branches.append(button);
  });

  const template = byId('wish-row').content;
  for (const wish of wishes) {
    const row = template.cloneNode(true);
    const button = row.querySelector('button');
    button.prepend(bulb(wish.color));
    button.querySelector('strong').textContent = wish.message;
    button.querySelector('small').textContent = wish.author || 'Anonymous';
    button.onclick = () => openWish(wish);
    wishList.append(row);
  }
  if (!wishes.length) {
    const item = document.createElement('li');
    item.className = 'empty-list';
    item.textContent = 'The tree is ready for its first wish.';
    wishList.append(item);
  }
  byId('wish-count').textContent = wishes.length;
  byId('add-wish').disabled = placing || occupied.size === slots.length;
  byId('placement').hidden = !placing;
}

byId('add-wish').addEventListener('click', () => {
  placing = true;
  renderWishes();
  branches.querySelector('.empty')?.focus({ preventScroll: true });
  stage.scrollIntoView({ block: 'nearest' });
});
byId('cancel-place').addEventListener('click', () => {
  placing = false;
  renderWishes();
  byId('add-wish').focus();
});
function openWish(wish) {
  selectedSlot = wish.slot;
  byId('read-message').textContent = wish.message;
  byId('read-author').textContent = wish.author || 'Anonymous';
  readDialog.showModal();
}
document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

wishForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(wishForm);
  const message = form.get('message').trim();
  if (!message) {
    wishForm.elements.message.setCustomValidity('Write a wish to hang.');
    wishForm.elements.message.reportValidity();
    return;
  }
  wishes = [
    ...wishes,
    {
      slot: selectedSlot,
      color: form.get('color'),
      message,
      author: form.get('author').trim(),
    },
  ];
  saveWishes();
  writeDialog.close();
  placing = false;
  renderWishes();
  branches.querySelector('[data-slot="' + selectedSlot + '"]')?.focus();
});
wishForm.elements.message.addEventListener('input', () =>
  wishForm.elements.message.setCustomValidity(''),
);
wishForm.addEventListener('reset', () => wishForm.elements.message.setCustomValidity(''));
byId('remove').addEventListener('click', () => {
  wishes = wishes.filter((wish) => wish.slot !== selectedSlot);
  saveWishes();
  readDialog.close();
  renderWishes();
  (placing ? branches.querySelector('.empty') : byId('add-wish'))?.focus();
});
renderWishes();

// Playback and frequency analysis
const keyboardCanvas = byId('keybed');
const drawKeyboard = createKeybed(keyboardCanvas);
const bounceHeight = byId('bounce-height');
const ballColors = byId('ball-colors').querySelectorAll('[data-color]');
let ballColor = ballColors[0].dataset.color;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const levels = new Float32Array(40);
const beatLight = byId('beat-light');
const drawDecorations = createTreeDecorations(byId('tree-decorations'));

// Sound instrumental of J. L. Pierpont's 1857 Jingle Bells.
const holidaySong = {
  name: 'Jingle Bells',
  arrayBuffer() {
    const bytes = atob(byId('bells').textContent);
    return Uint8Array.from(bytes, (character) => character.charCodeAt(0)).buffer;
  },
};
let audioContext, analyser, outputGain, spectrum, bandBins;
let track = null, source = null, beats = [];
let offset = 0, startedAt = 0;
let holidayTrack = false, loading = false;
let trackVersion = 0, playbackRequest = 0;
let previewAt = null, animation = null;

function prepareAudio() {
  if (audioContext) return;
  audioContext = new AudioContext();
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.72;
  outputGain = audioContext.createGain();
  analyser.connect(outputGain);
  outputGain.connect(audioContext.destination);
  spectrum = new Uint8Array(analyser.frequencyBinCount);
  bandBins = Array.from(levels, (_, index) => {
    const frequency = 55 * 2 ** (index / 6);
    return Math.min(
      spectrum.length - 1,
      Math.round((frequency * analyser.fftSize) / audioContext.sampleRate),
    );
  });
}

// Look for peaks in the change in energy between 10 ms windows.
async function detectBeatTimes(buffer, loadId) {
  const samples = buffer.getChannelData(0);
  const windowSize = Math.round(buffer.sampleRate * 0.01);
  const times = [0];
  let bass = 0;
  let previousLevel = 0;
  let averageRise = 0;
  let previousRise = 0;
  let olderRise = 0;
  let threshold = 0;

  for (let start = 0; start < samples.length; start += windowSize) {
    const end = Math.min(samples.length, start + windowSize);
    let energy = 0;
    for (let index = start; index < end; index += 2) {
      const sample = samples[index];
      bass += 0.08 * (sample - bass);
      energy += bass * bass + 0.14 * sample * sample;
    }

    const level = Math.log1p(140 * Math.sqrt(energy / windowSize));
    const rise = Math.max(0, level - previousLevel);
    const time = (start - windowSize) / buffer.sampleRate;
    const peak = previousRise > olderRise && previousRise >= rise && previousRise > threshold;
    if (peak && time - times.at(-1) > 0.24 && time < buffer.duration - 0.08) {
      times.push(time);
    }

    threshold = Math.max(0.055, averageRise * 1.7);
    averageRise += 0.04 * (rise - averageRise);
    olderRise = previousRise;
    previousRise = rise;
    previousLevel = level;

    // Let the user switch tracks while a long file is being analyzed.
    if (start % (windowSize * 2000) === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (loadId !== trackVersion) return [];
    }
  }
  times.push(buffer.duration);
  return times;
}

function playbackTime() {
  return source ? Math.min(track.duration, offset + audioContext.currentTime - startedAt) : offset;
}
function timeLabel(value) {
  const seconds = Math.floor(value);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}
function updatePlayer() {
  const position = playbackTime();
  seek.value = position;
  byId('clock').textContent = timeLabel(position) + ' / ' + timeLabel(track?.duration ?? 0);
  byId('play').disabled = loading;
  seek.disabled = loading;
  byId('play').setAttribute('aria-label', source ? 'Pause' : 'Play');
  byId('play').firstElementChild.textContent = source ? 'Ⅱ' : '▶';
  byId('preview').setAttribute('aria-pressed', String(previewAt !== null));
  byId('mode').textContent = source ? 'Playing' : previewAt !== null ? 'Silent preview' : 'Still';
  byId('preview').textContent = previewAt !== null ? 'Stop preview' : 'Preview lights';
}
function pauseTrack() {
  playbackRequest++;
  if (source) {
    offset = playbackTime();
    source.onended = null;
    source.stop();
    source.disconnect();
    source = null;
  }
  updatePlayer();
}
function startTrack() {
  if (offset >= track.duration) offset = 0;
  const next = audioContext.createBufferSource();
  outputGain.gain.value = holidayTrack ? 0.38 : 1;
  next.buffer = track;
  next.connect(analyser);
  next.onended = () => {
    if (source !== next) return;
    next.disconnect();
    source = null;
    offset = 0;
    if (holidayTrack) startTrack();
    else updatePlayer();
  };
  startedAt = audioContext.currentTime;
  next.start(0, offset);
  source = next;
  updatePlayer();
  scheduleDraw();
}
async function loadTrack(file) {
  if (!file) return;
  const loadVersion = ++trackVersion;
  loading = true;
  previewAt = null;
  pauseTrack();
  const autoplayRequest = playbackRequest;
  audioStatus.textContent = file === holidaySong ? '' : 'Finding the beats…';

  try {
    prepareAudio();
    const decoded = await audioContext.decodeAudioData(await file.arrayBuffer());
    if (loadVersion !== trackVersion) return;
    const mapped = await detectBeatTimes(decoded, loadVersion);
    if (loadVersion !== trackVersion) return;

    holidayTrack = file === holidaySong;
    track = decoded;
    beats = mapped;
    offset = 0;
    seek.max = track.duration;
    byId('track').textContent = file.name;
    byId('track').title = file.name;
    byId('transport').hidden = false;
    audioStatus.textContent = '';
    if (holidayTrack && playbackRequest === autoplayRequest) {
      audioStatus.textContent = 'Press ▶ to start Jingle Bells.';
      resumeTrack(autoplayRequest, true);
    }
  } catch {
    if (loadVersion === trackVersion) {
      audioStatus.textContent = 'Couldn’t read that file. Try an MP3 or WAV.';
    }
  } finally {
    if (loadVersion === trackVersion) {
      loading = false;
      updatePlayer();
    }
  }
}

byId('choose').addEventListener('click', () => byId('song').click());
byId('song').addEventListener('change', (event) => {
  const [file] = event.target.files;
  event.target.value = '';
  loadTrack(file);
});
for (const dropTarget of [stage, keyboardCanvas]) {
  dropTarget.addEventListener('dragover', (event) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    dropTarget.classList.add('dragging');
  });
  dropTarget.addEventListener('dragleave', (event) => {
    if (!dropTarget.contains(event.relatedTarget)) dropTarget.classList.remove('dragging');
  });
  dropTarget.addEventListener('drop', (event) => {
    event.preventDefault();
    dropTarget.classList.remove('dragging');
    loadTrack(event.dataTransfer.files[0]);
  });
}
async function resumeTrack(request, autoplay = false) {
  try {
    await audioContext.resume();
    if (request !== playbackRequest || source || audioContext.state !== 'running') return;
    previewAt = null;
    audioStatus.textContent = '';
    startTrack();
  } catch {
    if (!autoplay && request === playbackRequest) {
      audioStatus.textContent = 'Playback couldn’t start. Try pressing Play again.';
    }
  }
}

byId('play').onclick = () => {
  if (!track || loading) return;
  if (source) pauseTrack();
  else resumeTrack(++playbackRequest);
};
seek.addEventListener('input', () => {
  const target = Number(seek.value);
  const wasPlaying = Boolean(source);
  pauseTrack();
  offset = Math.min(target, track.duration);
  if (wasPlaying && offset < track.duration) startTrack();
  else updatePlayer();
});
byId('preview').addEventListener('click', () => {
  const next = previewAt === null ? performance.now() : null;
  previewAt = next;
  if (next !== null && holidayTrack) audioStatus.textContent = '';
  pauseTrack();
  scheduleDraw();
});

function beatIndex(time) {
  let low = 0;
  let high = beats.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (beats[middle] <= time) low = middle;
    else high = middle - 1;
  }
  return low;
}

// Both canvases follow the same playback clock.
function drawLights(now) {
  animation = null;
  const position = playbackTime();
  const timestamp = source && audioContext.getOutputTimestamp?.();
  const audible =
    timestamp?.performanceTime > 0
      ? offset + timestamp.contextTime - startedAt + (now - timestamp.performanceTime) / 1000
      : position;
  const time = source
    ? Math.max(0, Math.min(position, audible))
    : previewAt !== null
      ? Math.max(0, (now - previewAt) / 1000)
      : 0;
  const active = Boolean(source || previewAt !== null);
  const playhead = source ? beatIndex(time) : Math.floor(time / 0.53);
  const beatTime = source ? beats[playhead] : playhead * 0.53;
  const hasBeat = previewAt !== null || (source && playhead > 0);
  const pulse = hasBeat ? Math.exp(-Math.max(0, time - beatTime) * 9) : 0;
  const motion = reducedMotion.matches ? 0 : 1;
  if (source) analyser.getByteFrequencyData(spectrum);
  for (let index = 0; index < levels.length; index++) {
    let level = 0;
    if (source) level = spectrum[bandBins[index]] / 255;
    else if (previewAt !== null) {
      const ripple = Math.sin(time * 5 - index * 0.34) * 0.5 + 0.5;
      level = (pulse * 0.44 + 0.43 * ripple ** 2) * (1 - index / 69);
    }
    levels[index] = level;
  }

  const target = visibleBulbs.length ? playhead % visibleBulbs.length : -1;
  visibleBulbs.forEach(({ element, band }, index) => {
    const energy = Math.min(
      1.35,
      levels[band] * 0.75 + (index === target ? pulse * 0.86 : pulse * 0.27),
    );
    element.style.setProperty('--lift', -10 * energy * motion + 'px');
    element.style.setProperty('--scale', 1 + 0.48 * energy * motion);
    element.style.setProperty('--glow', 12 + 32 * energy * motion + 'px');
  });
  beatLight.style.opacity = String((pulse * 0.47 + levels[4] * 0.34) * motion);
  const moving = Boolean(motion && (previewAt !== null || (source && beats.length > 2)));
  const nextBeatTime = source ? beats[playhead + 1] : beatTime + 0.53;
  const elapsed = Math.max(0, time - beatTime);
  drawDecorations(levels, pulse, elapsed, time, motion);
  const progress =
    moving && nextBeatTime > beatTime ? Math.min(1, elapsed / (nextBeatTime - beatTime)) : 0;
  const levelForBin = (bin) => {
    if (!motion) return 0;
    if (source) return spectrum[bin] / 255;
    const levelIndex = Math.round((Math.log2(bin / 2) * (levels.length - 1)) / 8);
    return levels[levelIndex];
  };
  drawKeyboard(
    levelForBin,
    moving ? playhead : 0,
    progress,
    elapsed,
    moving,
    Number(bounceHeight.value),
    ballColor,
  );
  if (source) {
    seek.value = position;
    byId('clock').textContent = timeLabel(position) + ' / ' + timeLabel(track.duration);
  }
  if (active) scheduleDraw();
}

function scheduleDraw() {
  if (animation === null) animation = requestAnimationFrame(drawLights);
}

bounceHeight.addEventListener('input', scheduleDraw);
reducedMotion.addEventListener('change', scheduleDraw);
new ResizeObserver(scheduleDraw).observe(keyboardCanvas);
for (const button of ballColors) {
  button.style.backgroundColor = button.dataset.color;
  button.addEventListener('click', () => {
    ballColor = button.dataset.color;
    for (const option of ballColors) option.setAttribute('aria-pressed', String(option === button));
    scheduleDraw();
  });
}
scheduleDraw();

window.addEventListener('DOMContentLoaded', () => loadTrack(holidaySong));
