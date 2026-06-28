(() => {
  'use strict';

  const canvas = document.getElementById('letterCanvas');
  const ctx = canvas.getContext('2d');
  const statusText = document.getElementById('statusText');
  const W = canvas.width;
  const H = canvas.height;

  const fonts = {
    sans: '"Jua", "Noto Sans KR", sans-serif',
    hand: '"Gowun Dodum", "Noto Sans KR", sans-serif'
  };

  const defaultState = {
    mainTitle: 'LETTER',
    pairName: 'NAME 01 × NAME 02',
    letterDate: '2026.00.00',
    toLine: 'To. NAME 02',
    letterSubject: '편지 제목을 입력해주세요',
    bodyText: '편지 내용을 입력해주세요.',
    closingLine: '마무리 문장을 입력해주세요',
    fromLine: 'From. NAME 01',
    fromLabel: 'FROM',
    toLabel: 'TO',
    senderName: 'NAME 01',
    senderSub: 'sender memo',
    senderNo: 'No. 01',
    receiverName: 'NAME 02',
    receiverSub: 'receiver memo',
    receiverNo: 'No. 02',
    bg1: '#fff8fb',
    bg2: '#f4ebff',
    backPaper: '#fff0f5',
    letterPaper: '#fffdf7',
    letterBorder: '#d984ab',
    ticketPaper: '#fff1f5',
    ticketBorder: '#d984ab',
    point: '#ef94b7',
    subPoint: '#d8cdf4',
    textMain: '#554b60',
    textSub: '#8c7897',
    heart: '#f7a9c8',
    sparkle: '#fff6bf',
    stamp: '#d984ab',
    thread: '#cc4d5b',
    showBackPapers: true,
    showBackTickets: true,
    showStamps: true,
    showThread: true,
    showHearts: true,
    showSparkles: true,
    showTape: true,
    gifSeconds: 3,
    gifFps: 8,
    floatPower: 5,
    mainArtOpacity: 0.82,
    motionOff: false
  };

  const presets = {
    sakura: {
      bg1: '#fff8fb', bg2: '#f4ebff', backPaper: '#fff0f5', letterPaper: '#fffdf7',
      letterBorder: '#d984ab', ticketPaper: '#fff1f5', ticketBorder: '#d984ab',
      point: '#ef94b7', subPoint: '#d8cdf4', textMain: '#554b60', textSub: '#8c7897',
      heart: '#f7a9c8', sparkle: '#fff6bf', stamp: '#d984ab', thread: '#cc4d5b'
    },
    strawberry: {
      bg1: '#fff7f9', bg2: '#ffe2ea', backPaper: '#fff0f3', letterPaper: '#fffefb',
      letterBorder: '#dd6b91', ticketPaper: '#fff3f6', ticketBorder: '#dd6b91',
      point: '#ee7dab', subPoint: '#ffd1df', textMain: '#5b4755', textSub: '#967487',
      heart: '#ff8bb9', sparkle: '#fff4a5', stamp: '#d7678c', thread: '#cd4666'
    },
    red: {
      bg1: '#fff6f3', bg2: '#ffe1e1', backPaper: '#fff0ee', letterPaper: '#fffdf9',
      letterBorder: '#db7a7a', ticketPaper: '#fff1ef', ticketBorder: '#db7a7a',
      point: '#e97171', subPoint: '#ffd0d0', textMain: '#5f4b4b', textSub: '#977878',
      heart: '#f38a8a', sparkle: '#fff1a8', stamp: '#d26d6d', thread: '#bf4747'
    },
    orange: {
      bg1: '#fff9f3', bg2: '#ffe9d5', backPaper: '#fff2e3', letterPaper: '#fffef8',
      letterBorder: '#dca06b', ticketPaper: '#fff4e8', ticketBorder: '#dca06b',
      point: '#eea15e', subPoint: '#ffd3ab', textMain: '#5e4e42', textSub: '#9b7d61',
      heart: '#f0ad76', sparkle: '#fff2aa', stamp: '#d8915c', thread: '#cb7042'
    },
    yellow: {
      bg1: '#fffdf2', bg2: '#fff1bf', backPaper: '#fff6d7', letterPaper: '#fffef9',
      letterBorder: '#d8bd5f', ticketPaper: '#fff7dd', ticketBorder: '#d8bd5f',
      point: '#e8c854', subPoint: '#fff0a5', textMain: '#615742', textSub: '#97895f',
      heart: '#f3d86a', sparkle: '#fff8bf', stamp: '#cfae48', thread: '#c97e41'
    },
    green: {
      bg1: '#f7fff6', bg2: '#def4d7', backPaper: '#ebf8e7', letterPaper: '#fffef9',
      letterBorder: '#88bb88', ticketPaper: '#eff8ee', ticketBorder: '#88bb88',
      point: '#7ebc7b', subPoint: '#c7ebc3', textMain: '#4f5a4f', textSub: '#738a73',
      heart: '#8fd19b', sparkle: '#fff3bf', stamp: '#71a872', thread: '#ba5956'
    },
    sky: {
      bg1: '#f8fbff', bg2: '#eaf7ff', backPaper: '#eff9ff', letterPaper: '#fffefc',
      letterBorder: '#8dbfe0', ticketPaper: '#f1fbff', ticketBorder: '#8dbfe0',
      point: '#86c4eb', subPoint: '#d4ecff', textMain: '#54606e', textSub: '#7b8794',
      heart: '#9ecff4', sparkle: '#fff4b8', stamp: '#7daed1', thread: '#c45d72'
    },
    blue: {
      bg1: '#f5f9ff', bg2: '#dfe9ff', backPaper: '#ebf1ff', letterPaper: '#fffefc',
      letterBorder: '#7ea0db', ticketPaper: '#eef3ff', ticketBorder: '#7ea0db',
      point: '#6d90d8', subPoint: '#cad8ff', textMain: '#4e5570', textSub: '#737b94',
      heart: '#8ea7f0', sparkle: '#fff4b8', stamp: '#6789d0', thread: '#bf5478'
    },
    navy: {
      bg1: '#f6f7ff', bg2: '#d8def4', backPaper: '#e8ebfb', letterPaper: '#fffefb',
      letterBorder: '#6578a8', ticketPaper: '#eef1ff', ticketBorder: '#6578a8',
      point: '#6578b9', subPoint: '#cad2f3', textMain: '#474d62', textSub: '#707893',
      heart: '#7f90d4', sparkle: '#fff2bf', stamp: '#5f73a5', thread: '#bb5464'
    },
    lavender: {
      bg1: '#fbf7ff', bg2: '#efe8ff', backPaper: '#f6efff', letterPaper: '#fffdf8',
      letterBorder: '#b79be1', ticketPaper: '#faf2ff', ticketBorder: '#b79be1',
      point: '#c8acec', subPoint: '#ecd8ff', textMain: '#514a65', textSub: '#817795',
      heart: '#d4b8f2', sparkle: '#fff1a6', stamp: '#a985d2', thread: '#bc5879'
    },
    purple: {
      bg1: '#faf6ff', bg2: '#e2d8ff', backPaper: '#efe9ff', letterPaper: '#fffef9',
      letterBorder: '#9578c8', ticketPaper: '#f5efff', ticketBorder: '#9578c8',
      point: '#9c7fe0', subPoint: '#d9c9ff', textMain: '#51486a', textSub: '#7b7393',
      heart: '#b59ae9', sparkle: '#fff0bb', stamp: '#8b6dc0', thread: '#c25378'
    },
    cream: {
      bg1: '#fffaf1', bg2: '#fff1df', backPaper: '#fff3dc', letterPaper: '#fffdf5',
      letterBorder: '#c9936b', ticketPaper: '#fff3df', ticketBorder: '#c9936b',
      point: '#e0a777', subPoint: '#f2d7b8', textMain: '#5e5049', textSub: '#927b6e',
      heart: '#e8a2a6', sparkle: '#fff6c7', stamp: '#c48662', thread: '#bf6750'
    },
    mono: {
      bg1: '#f8f8f8', bg2: '#dedede', backPaper: '#ededed', letterPaper: '#fffefa',
      letterBorder: '#707070', ticketPaper: '#f5f5f5', ticketBorder: '#6f6f6f',
      point: '#595959', subPoint: '#cfcfcf', textMain: '#343434', textSub: '#727272',
      heart: '#8b8b8b', sparkle: '#ffffff', stamp: '#5c5c5c', thread: '#1f1f1f'
    }
  };

  let state = { ...defaultState };
  const imageSources = { senderThumb: '', receiverThumb: '', sdOne: '', sdTwo: '', mainArt: '' };
  const images = { senderThumb: null, receiverThumb: null, sdOne: null, sdTwo: null, mainArt: null };

  const sparkles = [
    [58, 86, 10, 0.10], [104, 160, 9, 0.24], [148, 742, 11, 0.56], [215, 314, 14, 0.84],
    [276, 110, 9, 0.42], [326, 818, 12, 0.63], [370, 240, 10, 0.18], [442, 66, 11, 0.72],
    [504, 852, 12, 0.35], [630, 132, 9, 0.48], [704, 760, 13, 0.81], [772, 416, 11, 0.12],
    [884, 58, 10, 0.50], [946, 206, 12, 0.30], [1004, 502, 12, 0.60], [1098, 136, 10, 0.22],
    [1168, 286, 12, 0.74], [1200, 792, 13, 0.44], [1118, 888, 11, 0.92], [252, 914, 10, 0.38]
  ];

  const bgPapers = [
    [30, 22, 270, 216, -12, 0.24], [72, 184, 294, 240, 6, 0.28], [40, 392, 300, 258, -7, 0.24],
    [52, 646, 284, 228, 11, 0.22], [258, 14, 264, 218, 8, 0.20], [260, 736, 270, 196, -10, 0.18],
    [890, 20, 314, 228, -7, 0.22], [986, 198, 252, 188, 10, 0.20], [965, 618, 248, 208, -10, 0.20],
    [770, 740, 260, 180, 8, 0.16], [1025, 790, 210, 136, 14, 0.18], [812, 404, 208, 146, 5, 0.14]
  ];

  const bgTickets = [
    [26, 274, 210, 68, 9, 0.34], [112, 542, 188, 64, -8, 0.30], [175, 866, 220, 70, 6, 0.28],
    [1018, 86, 186, 66, -7, 0.28], [1062, 506, 178, 62, 5, 0.28], [938, 886, 224, 72, -9, 0.24]
  ];

  const bgStamps = [
    [16, 44, 70, 84, -9, 0.62, '♡'], [1172, 46, 72, 86, 12, 0.44, '✦'], [1152, 824, 78, 92, -8, 0.48, '✧'],
    [58, 874, 80, 94, 10, 0.42, '☆'], [208, 52, 56, 68, 5, 0.34, '✉'], [1028, 292, 62, 74, 8, 0.30, '♥'],
    [108, 702, 58, 70, -11, 0.34, '✦'], [1220, 642, 50, 62, 9, 0.32, '✧']
  ];

  function setStatus(text) { statusText.textContent = text; }
  function deg(n) { return n * Math.PI / 180; }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function pulse(t, phase = 0) { return (Math.sin((t + phase) * Math.PI * 2) + 1) / 2; }
  function floatWave(t, phase = 0, p = 1) { return Math.sin((t + phase) * Math.PI * 2) * p; }

  function withAlpha(hex, alpha) {
    const c = hex.replace('#', '');
    const hex6 = c.length === 3 ? c.split('').map((ch) => ch + ch).join('') : c;
    const bigint = parseInt(hex6, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function roundRectPath(c, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + radius, y);
    c.lineTo(x + w - radius, y);
    c.quadraticCurveTo(x + w, y, x + w, y + radius);
    c.lineTo(x + w, y + h - radius);
    c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    c.lineTo(x + radius, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - radius);
    c.lineTo(x, y + radius);
    c.quadraticCurveTo(x, y, x + radius, y);
    c.closePath();
  }

  function rotated(c, x, y, w, h, angle, drawFn) {
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate(deg(angle));
    drawFn(c, -w / 2, -h / 2, w, h);
    c.restore();
  }

  function drawDropShadowRect(c, x, y, w, h, r, fill, shadow = 'rgba(90, 57, 83, 0.13)') {
    c.save();
    c.shadowColor = shadow;
    c.shadowBlur = 16;
    c.shadowOffsetY = 10;
    roundRectPath(c, x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function drawBackground(t) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, state.bg1);
    g.addColorStop(1, state.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = 0.14;
    for (let y = 20; y < H; y += 38) {
      for (let x = 18; x < W; x += 38) {
        ctx.fillStyle = (x + y) % 76 === 0 ? '#ffffff' : withAlpha(state.point, 0.7);
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    drawEdgeDecor(t);

    if (state.showHearts) {
      ctx.save();
      ctx.globalAlpha = 0.08 + pulse(t, 0.1) * 0.08;
      drawHeart(ctx, 643, 506, 286, state.heart, 0);
      ctx.restore();
    }
  }

  function drawEdgeDecor(t) {
    if (!state.showStamps) return;
    drawPerforatedStrip(0, 0, 36, H, -3);
    drawPerforatedStrip(W - 36, 0, 36, H, 3);
    drawPerforatedStrip(0, 0, W, 28, 0, true);
    drawPerforatedStrip(0, H - 28, W, 28, 0, true);
  }

  function drawPerforatedStrip(x, y, w, h, angle = 0, horizontal = false) {
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      c.globalAlpha = 0.22;
      roundRectPath(c, rx, ry, rw, rh, 6);
      c.fillStyle = withAlpha(state.subPoint, 0.85);
      c.fill();
      c.strokeStyle = withAlpha(state.ticketBorder, 0.45);
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = withAlpha('#ffffff', 0.86);
      if (horizontal) {
        for (let ix = 8; ix < rw - 8; ix += 18) {
          c.beginPath();
          c.arc(rx + ix, ry + 5, 3.2, 0, Math.PI * 2);
          c.fill();
          c.beginPath();
          c.arc(rx + ix, ry + rh - 5, 3.2, 0, Math.PI * 2);
          c.fill();
        }
      } else {
        for (let iy = 8; iy < rh - 8; iy += 18) {
          c.beginPath();
          c.arc(rx + 5, ry + iy, 3.2, 0, Math.PI * 2);
          c.fill();
          c.beginPath();
          c.arc(rx + rw - 5, ry + iy, 3.2, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.restore();
    });
  }

  function drawBackgroundCollage(t) {
    if (state.showBackPapers) {
      bgPapers.forEach(([x, y, w, h, a, op], i) => drawBackgroundPaper(x, y, w, h, a, op, i));
    }
    if (state.showBackTickets) {
      bgTickets.forEach(([x, y, w, h, a, op]) => drawBackTicket(x, y, w, h, a, op));
    }
    if (state.showStamps) {
      bgStamps.forEach(([x, y, w, h, a, op, icon]) => drawStamp(x, y, w, h, a, op, icon));
      drawPostmark(188, 250, 170, 74, 11, 0.18, 'LETTER');
    }
    if (state.showThread) {
      drawThread(t);
    }
  }

  function drawBackgroundPaper(x, y, w, h, angle, alpha, seed) {
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      c.globalAlpha = alpha;
      drawDropShadowRect(c, rx, ry, rw, rh, 8, state.backPaper, 'rgba(92, 70, 90, 0.08)');
      roundRectPath(c, rx, ry, rw, rh, 8);
      c.strokeStyle = withAlpha(state.letterBorder, 0.32);
      c.lineWidth = 1.6;
      c.stroke();
      c.strokeStyle = withAlpha(state.textSub, 0.18);
      c.lineWidth = 1.2;
      for (let i = 0; i < Math.max(4, Math.floor(rh / 46)); i += 1) {
        const yy = ry + 26 + i * 34;
        c.beginPath();
        c.moveTo(rx + 18, yy);
        c.lineTo(rx + rw - 18 - ((i + seed) % 3) * 16, yy);
        c.stroke();
      }
      c.restore();
    });
  }

  function drawBackTicket(x, y, w, h, angle, alpha) {
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      c.globalAlpha = alpha;
      drawDropShadowRect(c, rx, ry, rw, rh, 7, state.ticketPaper, 'rgba(92, 70, 90, 0.08)');
      roundRectPath(c, rx, ry, rw, rh, 7);
      c.strokeStyle = withAlpha(state.ticketBorder, 0.52);
      c.lineWidth = 1.8;
      c.stroke();
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(rx + 62, ry + 12);
      c.lineTo(rx + 62, ry + rh - 12);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = withAlpha(state.subPoint, 0.6);
      c.fillRect(rx + 14, ry + 13, 34, rh - 26);
      c.restore();
    });
  }

  function drawStamp(x, y, w, h, angle, alpha, icon) {
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      c.globalAlpha = alpha;
      roundRectPath(c, rx, ry, rw, rh, 4);
      c.fillStyle = withAlpha(state.subPoint, 0.72);
      c.fill();
      c.strokeStyle = withAlpha(state.stamp, 0.85);
      c.setLineDash([4, 4]);
      c.lineWidth = 2;
      c.stroke();
      c.setLineDash([]);
      c.font = `800 ${Math.floor(rh * 0.42)}px ${fonts.sans}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = withAlpha(state.stamp, 0.78);
      c.fillText(icon, rx + rw / 2, ry + rh / 2);
      c.restore();
    });
  }

  function drawPostmark(x, y, w, h, angle, alpha, text) {
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      c.globalAlpha = alpha;
      c.strokeStyle = state.stamp;
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(rx + rw / 2, ry + rh / 2, rw / 2 - 8, rh / 2 - 8, 0, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.ellipse(rx + rw / 2, ry + rh / 2, rw / 2 - 20, rh / 2 - 20, 0, 0, Math.PI * 2);
      c.stroke();
      c.font = `800 20px ${fonts.sans}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = state.stamp;
      c.fillText(String(text).slice(0, 12), rx + rw / 2, ry + rh / 2);
      c.restore();
    });
  }

  function drawThread(t) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = withAlpha(state.thread, 0.78);
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(-40, 188 + floatWave(t, 0.1, 2));
    ctx.bezierCurveTo(146, 116, 282, 282, 466, 236);
    ctx.bezierCurveTo(642, 194, 780, 86, 920, 116);
    ctx.bezierCurveTo(1084, 152, 1186, 258, 1320, 234);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = withAlpha('#ffffff', 0.28);
    ctx.stroke();
    drawThreadPin(210, 160, 11);
    drawThreadPin(484, 230, 10);
    drawThreadPin(920, 116, 12);

    ctx.strokeStyle = withAlpha(state.thread, 0.54);
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(1320, 764 + floatWave(t, 0.38, 2));
    ctx.bezierCurveTo(1162, 714, 1056, 830, 890, 792);
    ctx.bezierCurveTo(716, 752, 590, 676, 430, 720);
    ctx.bezierCurveTo(252, 770, 120, 876, -36, 834);
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = withAlpha('#ffffff', 0.22);
    ctx.stroke();
    drawThreadPin(968, 786, 10);
    drawThreadPin(662, 708, 9);
    drawThreadPin(250, 826, 9);
    ctx.restore();
  }

  function drawThreadPin(x, y, r) {
    ctx.save();
    ctx.fillStyle = withAlpha(state.thread, 0.88);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = withAlpha('#ffffff', 0.8);
    ctx.beginPath();
    ctx.arc(x - r * 0.24, y - r * 0.24, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMainArt(t) {
    const x = 792, y = 0, w = 488, h = 960;
    if (images.mainArt) {
      drawFadedImage(ctx, images.mainArt, x, y, w, h, Number(state.mainArtOpacity) || 0.82);
    } else {
      ctx.save();
      ctx.globalAlpha = 0.44;
      drawHeart(ctx, x + 330, y + 448, 370, state.heart, -8);
      ctx.globalAlpha = 0.5;
      roundRectPath(ctx, x + 110, y + 78, 390, 760, 10);
      ctx.fillStyle = withAlpha(state.subPoint, 0.54);
      ctx.fill();
      ctx.strokeStyle = withAlpha(state.point, 0.58);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = `800 48px ${fonts.sans}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = withAlpha(state.textSub, 0.9);
      ctx.fillText('MAIN ART', x + 306, y + 386);
      ctx.font = `500 20px ${fonts.sans}`;
      ctx.fillText('오른쪽 큰 일러스트', x + 306, y + 426);
      ctx.restore();
    }
  }

  function drawFadedImage(c, img, x, y, w, h, opacity) {
    const temp = drawFadedImage._temp || (drawFadedImage._temp = document.createElement('canvas'));
    temp.width = Math.max(1, Math.floor(w));
    temp.height = Math.max(1, Math.floor(h));
    const tc = temp.getContext('2d');
    tc.globalCompositeOperation = 'source-over';
    tc.globalAlpha = 1;
    tc.clearRect(0, 0, temp.width, temp.height);
    drawImageCoverRight(tc, img, 0, 0, temp.width, temp.height);
    tc.globalCompositeOperation = 'destination-in';
    const g = tc.createLinearGradient(0, 0, temp.width, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.10, 'rgba(0,0,0,0.10)');
    g.addColorStop(0.26, 'rgba(0,0,0,0.58)');
    g.addColorStop(0.44, 'rgba(0,0,0,0.96)');
    g.addColorStop(1, 'rgba(0,0,0,1)');
    tc.fillStyle = g;
    tc.fillRect(0, 0, temp.width, temp.height);
    c.save();
    c.globalAlpha = opacity;
    c.drawImage(temp, x, y, w, h);
    c.restore();
  }

  function drawTicket(x, y, w, h, angle, type) {
    const isFrom = type === 'from';
    const label = isFrom ? state.fromLabel : state.toLabel;
    const name = isFrom ? state.senderName : state.receiverName;
    const sub = isFrom ? state.senderSub : state.receiverSub;
    const no = isFrom ? state.senderNo : state.receiverNo;
    const img = isFrom ? images.senderThumb : images.receiverThumb;

    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      drawDropShadowRect(c, rx, ry, rw, rh, 8, state.ticketPaper, 'rgba(92, 70, 90, 0.16)');
      roundRectPath(c, rx, ry, rw, rh, 8);
      c.strokeStyle = state.ticketBorder;
      c.lineWidth = 2.4;
      c.stroke();

      c.setLineDash([5, 5]);
      c.strokeStyle = withAlpha(state.ticketBorder, 0.55);
      c.lineWidth = 1.7;
      c.beginPath();
      c.moveTo(rx + 98, ry + 12);
      c.lineTo(rx + 98, ry + rh - 12);
      c.stroke();
      c.setLineDash([]);

      drawPostageThumb(c, img, rx + 18, ry + 20, 66, 82, label);
      c.fillStyle = withAlpha(state.subPoint, 0.54);
      c.fillRect(rx + 18, ry + 110, 66, 20);

      c.textAlign = 'left';
      c.textBaseline = 'alphabetic';
      c.font = `800 24px ${fonts.sans}`;
      c.fillStyle = state.point;
      c.fillText(label || (isFrom ? 'FROM' : 'TO'), rx + 118, ry + 42);

      const nameFont = fitFont(c, name || '', 29, 18, rw - 138, `800 {size}px ${fonts.sans}`);
      c.font = `800 ${nameFont}px ${fonts.sans}`;
      c.fillStyle = state.textMain;
      wrapText(c, name || '', rx + 118, ry + 78, rw - 138, nameFont + 4, 2);

      c.font = `500 16px ${fonts.sans}`;
      c.fillStyle = state.textSub;
      c.fillText(sub || '', rx + 118, ry + rh - 30);
      c.textAlign = 'right';
      c.fillText(no || '', rx + rw - 16, ry + rh - 14);
      c.restore();
    });
  }

  function drawPostageThumb(c, img, x, y, w, h, label) {
    c.save();
    roundRectPath(c, x, y, w, h, 4);
    c.fillStyle = '#fff';
    c.fill();
    c.strokeStyle = withAlpha(state.ticketBorder, 0.9);
    c.setLineDash([3, 4]);
    c.lineWidth = 2;
    c.stroke();
    c.setLineDash([]);
    c.clip();
    if (img) {
      drawImageCover(c, img, x + 4, y + 4, w - 8, h - 8);
    } else {
      const g = c.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, withAlpha(state.subPoint, 0.74));
      g.addColorStop(1, withAlpha(state.point, 0.5));
      c.fillStyle = g;
      c.fillRect(x + 4, y + 4, w - 8, h - 8);
      c.font = `800 20px ${fonts.sans}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = withAlpha(state.textMain, 0.55);
      c.fillText(label === state.fromLabel ? 'F' : 'T', x + w / 2, y + h / 2);
    }
    c.restore();
  }

  function drawSdSticker(img, x, y, w, h, angle, t, phase, label) {
    const move = state.motionOff ? 0 : floatWave(t, phase, Number(state.floatPower));
    const rot = angle + (state.motionOff ? 0 : floatWave(t, phase, 0.8));
    rotated(ctx, x, y + move, w, h, rot, (c, rx, ry, rw, rh) => {
      c.save();
      c.shadowColor = 'rgba(92, 70, 90, 0.14)';
      c.shadowBlur = 10;
      c.shadowOffsetY = 8;
      if (img) {
        drawImageContain(c, img, rx + 4, ry + 4, rw - 8, rh - 8);
      } else {
        roundRectPath(c, rx + 24, ry + 20, rw - 48, rh - 40, 18);
        c.fillStyle = withAlpha(label === 'SD 1' ? state.point : state.subPoint, 0.55);
        c.fill();
        c.strokeStyle = withAlpha(state.letterBorder, 0.42);
        c.lineWidth = 2;
        c.stroke();
        drawHeart(c, rx + rw / 2, ry + rh / 2 - 12, 58, withAlpha(state.heart, 0.8), 0);
        c.font = `800 22px ${fonts.sans}`;
        c.textAlign = 'center';
        c.fillStyle = withAlpha(state.textMain, 0.8);
        c.fillText(label, rx + rw / 2, ry + rh - 42);
      }
      c.restore();
    });
  }

  function drawLetter(t) {
    const x = 398, y = 50, w = 520, h = 860, angle = -3.4;
    rotated(ctx, x, y, w, h, angle, (c, rx, ry, rw, rh) => {
      c.save();
      drawDropShadowRect(c, rx, ry, rw, rh, 10, state.letterPaper, 'rgba(92, 70, 90, 0.18)');
      roundRectPath(c, rx, ry, rw, rh, 10);
      c.strokeStyle = state.letterBorder;
      c.lineWidth = 2.6;
      c.stroke();

      c.save();
      c.globalAlpha = 0.25;
      c.strokeStyle = withAlpha(state.letterBorder, 0.42);
      c.lineWidth = 1.3;
      for (let line = 0; line < 13; line += 1) {
        const yy = ry + 224 + line * 45;
        c.beginPath();
        c.moveTo(rx + 56, yy);
        c.lineTo(rx + rw - 52, yy);
        c.stroke();
      }
      c.restore();

      if (state.showTape) {
        drawTape(c, rx + 30, ry - 12, 126, 26, -8);
        drawTape(c, rx + rw - 160, ry + rh - 14, 122, 26, 9);
      }

      c.textAlign = 'center';
      c.font = `800 42px ${fonts.sans}`;
      c.fillStyle = state.point;
      c.fillText((state.mainTitle || 'LETTER').toUpperCase(), rx + rw / 2, ry + 68);

      c.font = `600 19px ${fonts.sans}`;
      c.fillStyle = state.textSub;
      c.fillText(state.pairName || '', rx + rw / 2, ry + 98);

      c.textAlign = 'left';
      c.font = `800 24px ${fonts.hand}`;
      c.fillStyle = state.textMain;
      c.fillText(state.toLine || '', rx + 56, ry + 146);

      c.font = `800 28px ${fonts.hand}`;
      c.fillStyle = state.point;
      wrapText(c, state.letterSubject || '', rx + 56, ry + 196, rw - 112, 34, 2);

      drawBodyText(c, state.bodyText || '', rx + 56, ry + 266, rw - 112, 430);

      c.font = `700 22px ${fonts.hand}`;
      c.fillStyle = state.textSub;
      wrapText(c, state.closingLine || '', rx + 56, ry + 744, rw - 112, 30, 2);

      c.textAlign = 'right';
      c.font = `500 18px ${fonts.sans}`;
      c.fillStyle = state.textSub;
      c.fillText(state.letterDate || '', rx + rw - 52, ry + rh - 72);
      c.font = `800 24px ${fonts.hand}`;
      c.fillStyle = state.textMain;
      c.fillText(state.fromLine || '', rx + rw - 52, ry + rh - 38);

      c.restore();
    });
  }

  function drawBodyText(c, text, x, y, maxW, maxH) {
    const rawLines = String(text).split('\n');
    let fontSize = 24;
    let lineHeight = 38;
    let lines = [];
    while (fontSize >= 17) {
      c.font = `500 ${fontSize}px ${fonts.hand}`;
      lines = [];
      rawLines.forEach((line) => {
        if (!line.trim()) lines.push('');
        else lines.push(...wrapLines(c, line, maxW));
      });
      lineHeight = Math.round(fontSize * 1.56);
      if (lines.length * lineHeight <= maxH) break;
      fontSize -= 1;
    }
    c.font = `500 ${fontSize}px ${fonts.hand}`;
    c.fillStyle = state.textMain;
    c.textAlign = 'left';
    const maxLines = Math.floor(maxH / lineHeight);
    const visible = lines.slice(0, maxLines);
    if (lines.length > maxLines && visible.length) {
      visible[visible.length - 1] = visible[visible.length - 1].replace(/…?$/, '') + '…';
    }
    visible.forEach((line, i) => c.fillText(line, x, y + i * lineHeight));
  }

  function wrapLines(c, text, maxW) {
    const chars = Array.from(String(text));
    const lines = [];
    let line = '';
    chars.forEach((ch) => {
      const test = line + ch;
      if (c.measureText(test).width > maxW && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function wrapText(c, text, x, y, maxWidth, lineHeight, maxLines = 99) {
    const lines = [];
    String(text).split('\n').forEach((paragraph) => {
      if (!paragraph.trim()) lines.push('');
      else lines.push(...wrapLines(c, paragraph, maxWidth));
    });
    lines.slice(0, maxLines).forEach((line, i) => c.fillText(line, x, y + i * lineHeight));
    return Math.min(lines.length, maxLines) * lineHeight;
  }

  function fitFont(c, text, maxSize, minSize, maxWidth, template) {
    for (let size = maxSize; size >= minSize; size -= 1) {
      c.font = template.replace('{size}', size);
      if (c.measureText(String(text)).width <= maxWidth) return size;
    }
    return minSize;
  }

  function drawTape(c, x, y, w, h, angle) {
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate(deg(angle));
    roundRectPath(c, -w / 2, -h / 2, w, h, 4);
    c.fillStyle = withAlpha(state.subPoint, 0.55);
    c.fill();
    c.strokeStyle = withAlpha('#ffffff', 0.72);
    c.lineWidth = 1;
    c.stroke();
    c.restore();
  }

  function drawPostmarkLocal(c, x, y, w, h, angle, alpha, text) {
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate(deg(angle));
    c.globalAlpha = alpha;
    c.strokeStyle = state.stamp;
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, Math.PI * 2);
    c.stroke();
    c.font = `800 18px ${fonts.sans}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = state.stamp;
    c.fillText(String(text).slice(0, 10), 0, 0);
    c.restore();
  }

  function drawSparkles(t) {
    if (!state.showSparkles) return;
    sparkles.forEach(([x, y, r, phase], index) => {
      const p = state.motionOff ? 0.75 : pulse(t, phase);
      const scale = 0.65 + p * 0.95;
      const alpha = 0.2 + p * 0.8;
      const rot = state.motionOff ? 0 : floatWave(t, phase, 14);
      ctx.save();
      ctx.translate(x, y + (state.motionOff ? 0 : floatWave(t, phase + 0.2, 2)));
      ctx.rotate(deg(rot));
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = state.sparkle;
      ctx.fillStyle = state.sparkle;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(0, r);
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
      if (index % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.55, -r * 0.55);
        ctx.lineTo(r * 0.55, r * 0.55);
        ctx.moveTo(r * 0.55, -r * 0.55);
        ctx.lineTo(-r * 0.55, r * 0.55);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.8, r * 0.13), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawSmallHearts(t) {
    if (!state.showHearts) return;
    const popA = state.motionOff ? 1 : 0.88 + pulse(t, 0.55) * 0.22;
    const popB = state.motionOff ? 1 : 0.86 + pulse(t, 0.15) * 0.18;
    drawHeart(ctx, 352, 342 + (state.motionOff ? 0 : floatWave(t, 0.1, 2)), 42 * popA, withAlpha(state.heart, 0.74), -9);
    drawHeart(ctx, 318, 598 + (state.motionOff ? 0 : floatWave(t, 0.5, 2)), 30 * popB, withAlpha(state.heart, 0.58), 10);
    drawHeart(ctx, 982, 818 + (state.motionOff ? 0 : floatWave(t, 0.7, 1.5)), 38 * popB, withAlpha(state.heart, 0.52), 7);
  }

  function drawHeart(c, x, y, size, fill, angle = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(deg(angle));
    c.scale(size / 100, size / 100);
    c.beginPath();
    c.moveTo(0, 28);
    c.bezierCurveTo(-58, -18, -36, -62, 0, -34);
    c.bezierCurveTo(36, -62, 58, -18, 0, 28);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function drawImageCover(c, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawImageCoverRight(c, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = Math.max(0, iw - sw);
    const sy = (ih - sh) / 2;
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawImageContain(c, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.min(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = x + (w - dw) / 2;
    const dy = y + (h - dh) / 2;
    c.drawImage(img, dx, dy, dw, dh);
  }

  function renderFrame(t = 0) {
    const frameT = state.motionOff ? 0 : (t % 1);
    ctx.clearRect(0, 0, W, H);
    drawBackground(frameT);
    drawBackgroundCollage(frameT);
    drawMainArt(frameT);
    drawTicket(8, 90, 340, 144, -5, 'from');
    drawTicket(20, 724, 338, 144, 4, 'to');
    drawSdSticker(images.sdOne, 124, 314, 184, 216, -4, frameT, 0.0, 'SD 1');
    drawSdSticker(images.sdTwo, 34, 430, 196, 232, 5, frameT, 0.5, 'SD 2');
    drawLetter(frameT);
    drawSmallHearts(frameT);
    drawSparkles(frameT);
  }

  let startTime = performance.now();
  function loop(now) {
    const seconds = Number(state.gifSeconds) || 4;
    const t = ((now - startTime) / 1000 % seconds) / seconds;
    renderFrame(t);
    requestAnimationFrame(loop);
  }

  function bindControls() {
    document.querySelectorAll('[data-key]').forEach((el) => {
      const key = el.dataset.key;
      const apply = () => {
        if (el.type === 'checkbox') state[key] = el.checked;
        else if (el.type === 'range') state[key] = Number(el.value);
        else state[key] = el.value;
      };
      el.addEventListener('input', apply);
      el.addEventListener('change', apply);
    });

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Object.assign(state, presets[btn.dataset.preset]);
        syncControls();
        setStatus(`${btn.textContent} 팔레트 적용됨`);
      });
    });

    document.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.pick);
        if (input) input.click();
      });
    });

    document.querySelectorAll('[data-clear]').forEach((btn) => {
      btn.addEventListener('click', () => clearImage(btn.dataset.clear));
    });

    document.querySelectorAll('[data-image]').forEach((input) => {
      input.addEventListener('change', () => {
        if (!input.files || !input.files[0]) return;
        loadImageFile(input.dataset.image, input.files[0]);
        input.value = '';
      });
    });

    document.getElementById('downloadPng').addEventListener('click', downloadPng);
    document.getElementById('downloadPngTop').addEventListener('click', downloadPng);
    document.getElementById('downloadGif').addEventListener('click', downloadGif);
    document.getElementById('downloadGifTop').addEventListener('click', downloadGif);
    document.getElementById('downloadJson').addEventListener('click', downloadJson);
    document.getElementById('pickJson').addEventListener('click', () => document.getElementById('jsonInput').click());
    document.getElementById('jsonInput').addEventListener('change', loadJsonFile);
    document.getElementById('resetBtn').addEventListener('click', resetAll);
  }

  function syncControls() {
    document.querySelectorAll('[data-key]').forEach((el) => {
      const key = el.dataset.key;
      if (el.type === 'checkbox') el.checked = Boolean(state[key]);
      else el.value = state[key];
    });
    updateFileStatuses();
  }

  function loadImageFile(key, file) {
    const reader = new FileReader();
    reader.onload = () => loadImageSource(key, String(reader.result));
    reader.onerror = () => setStatus('이미지를 읽지 못했어요.');
    reader.readAsDataURL(file);
  }

  function loadImageSource(key, src) {
    const img = new Image();
    img.onload = () => {
      imageSources[key] = src;
      images[key] = img;
      updateFileStatuses();
      setStatus('이미지 적용됨');
    };
    img.onerror = () => setStatus('이미지 파일을 불러오지 못했어요.');
    img.src = src;
  }

  function clearImage(key) {
    imageSources[key] = '';
    images[key] = null;
    updateFileStatuses();
    setStatus('이미지 제거됨');
  }

  function updateFileStatuses() {
    document.querySelectorAll('[data-file-status]').forEach((el) => {
      const key = el.dataset.fileStatus;
      el.textContent = imageSources[key] ? '이미지 적용됨' : '이미지 없음';
    });
  }

  function makeFilename(ext) {
    const base = (state.pairName || 'letter_pair').trim().replace(/[\\/:*?"<>|]+/g, '').replace(/\s+/g, '_') || 'letter_pair';
    return `${base}_LETTER.${ext}`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function downloadPng() {
    renderFrame(0);
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatus('PNG 저장 실패');
        return;
      }
      downloadBlob(blob, makeFilename('png'));
      setStatus('PNG 저장 완료');
    }, 'image/png');
  }

  class GifByteWriter {
    constructor() {
      this.chunks = [];
      this.buffer = new Uint8Array(65536);
      this.offset = 0;
    }
    pushByte(value) {
      if (this.offset >= this.buffer.length) this.flush();
      this.buffer[this.offset++] = value & 255;
    }
    pushWord(value) {
      this.pushByte(value & 255);
      this.pushByte((value >> 8) & 255);
    }
    pushString(text) {
      for (let i = 0; i < text.length; i += 1) this.pushByte(text.charCodeAt(i));
    }
    pushArray(arr) {
      for (let i = 0; i < arr.length; i += 1) this.pushByte(arr[i]);
    }
    flush() {
      if (this.offset > 0) {
        this.chunks.push(this.buffer.slice(0, this.offset));
        this.buffer = new Uint8Array(65536);
        this.offset = 0;
      }
    }
    blob() {
      this.flush();
      return new Blob(this.chunks, { type: 'image/gif' });
    }
  }

  function buildFixedPalette() {
    const palette = new Uint8Array(256 * 3);
    let p = 0;
    for (let r = 0; r < 8; r += 1) {
      for (let g = 0; g < 8; g += 1) {
        for (let b = 0; b < 4; b += 1) {
          palette[p++] = Math.round((r / 7) * 255);
          palette[p++] = Math.round((g / 7) * 255);
          palette[p++] = Math.round((b / 3) * 255);
        }
      }
    }
    return palette;
  }

  const gifPalette = buildFixedPalette();

  function quantizeImageData(data) {
    const total = data.length / 4;
    const indexes = new Uint8Array(total);
    for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
      const r = data[i] >> 5;
      const g = data[i + 1] >> 5;
      const b = data[i + 2] >> 6;
      indexes[p] = (r << 5) | (g << 2) | b;
    }
    return indexes;
  }

  // 안정성 우선의 무압축형 GIF LZW.
  // 압축률은 낮지만, 외부 라이브러리/CDN 없이 크롬에서 바로 저장됩니다.
  function lzwEncodeRaw(indexes, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const endCode = clearCode + 1;
    const codeSize = minCodeSize + 1;
    const out = [];
    let bitBuffer = 0;
    let bitCount = 0;

    function writeCode(code) {
      bitBuffer |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        out.push(bitBuffer & 255);
        bitBuffer >>= 8;
        bitCount -= 8;
      }
    }

    function flushBits() {
      if (bitCount > 0) {
        out.push(bitBuffer & 255);
        bitBuffer = 0;
        bitCount = 0;
      }
    }

    // GIF 디코더의 코드 크기 증가를 피하려고 254픽셀마다 clear를 넣습니다.
    for (let i = 0; i < indexes.length; i += 254) {
      writeCode(clearCode);
      const end = Math.min(i + 254, indexes.length);
      for (let p = i; p < end; p += 1) writeCode(indexes[p]);
    }
    writeCode(clearCode);
    writeCode(endCode);
    flushBits();
    return new Uint8Array(out);
  }

  function writeGifSubBlocks(writer, bytes) {
    for (let i = 0; i < bytes.length; i += 255) {
      const len = Math.min(255, bytes.length - i);
      writer.pushByte(len);
      writer.pushArray(bytes.subarray(i, i + len));
    }
    writer.pushByte(0);
  }

  async function downloadGif() {
    const requestedSeconds = clamp(Number(state.gifSeconds) || 3, 2, 6);
    const requestedFps = clamp(Math.round(Number(state.gifFps) || 8), 6, 12);
    const frames = Math.min(24, Math.max(8, Math.round(requestedSeconds * requestedFps)));
    const delayCs = Math.max(2, Math.round((requestedSeconds * 100) / frames));
    const buttons = [document.getElementById('downloadGif'), document.getElementById('downloadGifTop')];
    buttons.forEach((btn) => { if (btn) btn.disabled = true; });
    setStatus(`GIF 생성 중… 0/${frames}`);

    try {
      const writer = new GifByteWriter();

      writer.pushString('GIF89a');
      writer.pushWord(W);
      writer.pushWord(H);
      writer.pushByte(0xF7); // global color table, 256 colors
      writer.pushByte(0);    // background index
      writer.pushByte(0);    // pixel aspect ratio
      writer.pushArray(gifPalette);

      // loop extension
      writer.pushByte(0x21);
      writer.pushByte(0xFF);
      writer.pushByte(0x0B);
      writer.pushString('NETSCAPE2.0');
      writer.pushByte(0x03);
      writer.pushByte(0x01);
      writer.pushWord(0);
      writer.pushByte(0x00);

      for (let i = 0; i < frames; i += 1) {
        renderFrame(i / frames);
        const imageData = ctx.getImageData(0, 0, W, H);
        const indexes = quantizeImageData(imageData.data);
        const compressed = lzwEncodeRaw(indexes, 8);

        // Graphic Control Extension
        writer.pushByte(0x21);
        writer.pushByte(0xF9);
        writer.pushByte(0x04);
        writer.pushByte(0x00); // no transparency, no disposal special handling
        writer.pushWord(delayCs);
        writer.pushByte(0x00);
        writer.pushByte(0x00);

        // Image Descriptor
        writer.pushByte(0x2C);
        writer.pushWord(0);
        writer.pushWord(0);
        writer.pushWord(W);
        writer.pushWord(H);
        writer.pushByte(0x00); // no local color table

        writer.pushByte(8); // LZW minimum code size
        writeGifSubBlocks(writer, compressed);

        if (i % 2 === 0 || i === frames - 1) {
          setStatus(`GIF 생성 중… ${i + 1}/${frames}`);
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }

      writer.pushByte(0x3B);
      downloadBlob(writer.blob(), makeFilename('gif'));
      setStatus('GIF 저장 완료');
      startTime = performance.now();
    } catch (err) {
      console.error(err);
      setStatus('GIF 저장 중 오류가 났어요.');
      alert('GIF 저장 중 오류가 났어요. 브라우저 메모리가 부족하면 GIF 길이나 FPS를 줄여주세요.');
    } finally {
      buttons.forEach((btn) => { if (btn) btn.disabled = false; });
    }
  }

  function downloadJson() {
    const data = { version: 2, state, images: imageSources };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, makeFilename('json'));
    setStatus('JSON 저장 완료');
  }

  function loadJsonFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(String(reader.result));
        state = { ...defaultState, ...(data.state || {}) };
        Object.keys(imageSources).forEach((key) => {
          imageSources[key] = '';
          images[key] = null;
        });
        const entries = Object.entries(data.images || {}).filter(([, src]) => src);
        await Promise.all(entries.map(([key, src]) => new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            imageSources[key] = src;
            images[key] = img;
            resolve();
          };
          img.onerror = resolve;
          img.src = src;
        })));
        syncControls();
        setStatus('JSON 불러오기 완료');
      } catch (err) {
        console.error(err);
        setStatus('JSON을 불러오지 못했어요.');
      }
      event.target.value = '';
    };
    reader.readAsText(file);
  }

  function resetAll() {
    const ok = confirm('초기 상태로 되돌릴까요? 입력한 텍스트와 이미지가 모두 지워져요.');
    if (!ok) return;
    state = { ...defaultState };
    Object.keys(imageSources).forEach((key) => {
      imageSources[key] = '';
      images[key] = null;
    });
    syncControls();
    setStatus('초기화 완료');
  }

  bindControls();
  syncControls();
  requestAnimationFrame(loop);
})();
