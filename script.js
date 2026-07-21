/**
 * Kat Landin x Early 2000s IDM / Aphex Twin Cybernetic Theme Engine
 * Mohammed Faris Alkhammash Edition
 */

(function () {
  'use strict';

  // Clear any old stored image override from localStorage
  try {
    localStorage.removeItem('portfolio_custom_config');
  } catch (e) {}

  // --- State & DOM References ---
  const movable = document.getElementById('movable');
  const heroImg = document.getElementById('hero-banner-img');
  const heroLink = document.getElementById('hero-banner-link');
  const canvas = document.getElementById('idm-canvas');

  let config = window.PORTFOLIO_CONFIG || {};
  config.heroImage = "assets/aphex_twin.gif";

  // --- 1. Early 2000s IDM Cyber Grid Canvas Engine ---
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    let mouseX = width / 2;
    let mouseY = height / 2;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const cols = 35;
    const rows = 25;
    let time = 0;
    let gridHue = 200; // Cyber Cyan default

    function drawIDMGrid() {
      ctx.clearRect(0, 0, width, height);

      // Deep dark backdrop glow
      const grad = ctx.createRadialGradient(mouseX, mouseY, 20, width / 2, height / 2, width * 0.8);
      grad.addColorStop(0, `hsla(${gridHue}, 80%, 15%, 0.4)`);
      grad.addColorStop(0.6, `hsla(${gridHue + 40}, 60%, 5%, 0.8)`);
      grad.addColorStop(1, '#030712');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const spacingX = width / cols;
      const spacingY = height / rows;

      ctx.lineWidth = 1;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacingX;
          const y = j * spacingY;

          // Waveform math offset
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const wave = Math.sin(dist * 0.015 - time * 2) * 12 * Math.max(0, 1 - dist / 500);

          const renderX = x + Math.cos(time + j) * 3;
          const renderY = y + wave;

          // Draw matrix nodes
          const alpha = Math.max(0.1, 1 - dist / (width * 0.6));
          ctx.fillStyle = `hsla(${gridHue + (wave * 4)}, 90%, 65%, ${alpha * 0.6})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Connect cyber grid lines
          if (i < cols && j < rows) {
            const nextX = (i + 1) * spacingX;
            const nextY = j * spacingY;
            ctx.strokeStyle = `hsla(${gridHue}, 70%, 45%, ${alpha * 0.12})`;
            ctx.beginPath();
            ctx.moveTo(renderX, renderY);
            ctx.lineTo(nextX, nextY);
            ctx.stroke();
          }
        }
      }

      time += 0.02;
      requestAnimationFrame(drawIDMGrid);
    }

    drawIDMGrid();

    const shuffleBtn = document.getElementById('btn-theme-wash');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        gridHue = (gridHue + 75) % 360;
      });
    }
  }

  // --- 2. Draggable Hero Banner Logic ---
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  let posX = 0, posY = 0, startX = 0, startY = 0;
  let totalMove = 0;
  const DRAG_THRESHOLD = 5;

  function mouseDown(e) {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;
    totalMove = 0;
    document.addEventListener('pointermove', mouseMove);
    document.addEventListener('pointerup', mouseUp);
  }

  function mouseMove(e) {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = e.clientX;
    startY = e.clientY;

    posX += dx;
    posY += dy;
    totalMove += Math.abs(dx) + Math.abs(dy);

    movable.style.transform = `translate(${posX}px, ${posY}px)`;
  }

  function mouseUp() {
    document.removeEventListener('pointermove', mouseMove);
    document.removeEventListener('pointerup', mouseUp);
  }

  if (heroLink) {
    heroLink.addEventListener('click', (e) => {
      if (totalMove > DRAG_THRESHOLD) {
        e.preventDefault();
        return;
      }
      const href = heroLink.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        openModal(href.substring(1));
      }
    });
  }

  if (!isTouchDevice && movable) {
    movable.addEventListener('pointerdown', mouseDown);
  }

  // --- 3. Modals & Navigation Handling ---
  function openModal(idKey) {
    let dialogId = 'modal-' + idKey;
    if (idKey === 'neon-pong') dialogId = 'modal-neon-pong';
    if (idKey === 'bio' || idKey === 'bio-modal') dialogId = 'modal-bio';
    if (idKey === 'interactive-magic' || idKey === 'magic' || idKey === 'logic-circuit') dialogId = 'modal-magic';
    if (idKey === 'config') dialogId = 'modal-config';

    const dialog = document.getElementById(dialogId);
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
      if (dialogId === 'modal-magic') initLogicCircuitGame();
      if (dialogId === 'modal-neon-pong') initNeonPongGame();
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(linkEl => {
    linkEl.addEventListener('click', (e) => {
      const targetHash = linkEl.getAttribute('href');
      if (targetHash && targetHash.length > 1) {
        const idKey = targetHash.substring(1);
        const dialog = document.getElementById('modal-' + idKey) || document.getElementById(idKey);
        if (dialog || idKey === 'neon-pong' || idKey === 'bio' || idKey === 'interactive-magic' || idKey === 'logic-circuit') {
          e.preventDefault();
          openModal(idKey);
        }
      }
    });
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close');
      const dialog = document.getElementById(targetId);
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll('dialog.app-modal').forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) dialog.close();
    });
  });


  // --- 4. GAME 1: Logic Circuit Builder ---
  let isCircuitInited = false;
  let currentLevel = 1;
  let inputA = 0;
  let inputB = 0;
  let selectedGate = 'AND';

  function initLogicCircuitGame() {
    if (isCircuitInited) {
      renderCircuitSVG();
      return;
    }
    isCircuitInited = true;

    const resetBtn = document.getElementById('btn-circuit-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        currentLevel = 1;
        inputA = 0;
        inputB = 0;
        selectedGate = 'AND';
        renderCircuitSVG();
      });
    }

    renderCircuitSVG();
  }

  function evaluateGate(gate, a, b) {
    if (gate === 'AND') return (a && b) ? 1 : 0;
    if (gate === 'OR') return (a || b) ? 1 : 0;
    if (gate === 'XOR') return (a !== b) ? 1 : 0;
    if (gate === 'NAND') return !(a && b) ? 1 : 0;
    if (gate === 'NOR') return !(a || b) ? 1 : 0;
    return 0;
  }

  function playSynthBeep(freq, type = 'sine') {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
  }

  function renderCircuitSVG() {
    const svg = document.getElementById('circuit-svg');
    const levelNum = document.getElementById('circuit-level-num');
    const levelName = document.getElementById('circuit-level-name');
    const statusMsg = document.getElementById('circuit-status-msg');
    if (!svg) return;

    let targetOutput = 1;
    let targetGateRequired = 'AND';
    if (currentLevel === 1) {
      targetGateRequired = 'AND';
      targetOutput = 1;
      if (levelName) levelName.textContent = 'AND Gate Logic (Target Output = 1)';
    } else if (currentLevel === 2) {
      targetGateRequired = 'XOR';
      targetOutput = 1;
      if (levelName) levelName.textContent = 'XOR Difference Logic (Target Output = 1)';
    } else {
      targetGateRequired = 'NOR';
      targetOutput = 1;
      if (levelName) levelName.textContent = 'NOR Active Zero Gate (Target Output = 1)';
    }

    if (levelNum) levelNum.textContent = currentLevel;

    const gateOutput = evaluateGate(selectedGate, inputA, inputB);
    const isLevelPassed = (gateOutput === targetOutput && selectedGate === targetGateRequired);

    if (statusMsg) {
      if (isLevelPassed) {
        statusMsg.textContent = `CPU CORE ONLINE! Output = ${gateOutput} (Level ${currentLevel} PASSED!)`;
        statusMsg.classList.add('active');
      } else {
        statusMsg.textContent = `Output = ${gateOutput} | Target = ${targetOutput} with ${targetGateRequired} Gate`;
        statusMsg.classList.remove('active');
      }
    }

    const colorWireA = inputA ? '#38bdf8' : '#f43f5e';
    const colorWireB = inputB ? '#38bdf8' : '#f43f5e';
    const colorWireOut = gateOutput ? '#38bdf8' : '#f43f5e';

    svg.innerHTML = `
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" stroke-width="0.5"/>
      </pattern>
      <rect width="550" height="280" fill="url(#grid)" />

      <g transform="translate(40, 70)" cursor="pointer" id="node-switch-a">
        <rect x="0" y="0" width="70" height="40" rx="8" fill="#1e293b" stroke="${colorWireA}" stroke-width="2" />
        <text x="35" y="24" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="bold">IN A: ${inputA}</text>
      </g>

      <g transform="translate(40, 170)" cursor="pointer" id="node-switch-b">
        <rect x="0" y="0" width="70" height="40" rx="8" fill="#1e293b" stroke="${colorWireB}" stroke-width="2" />
        <text x="35" y="24" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="bold">IN B: ${inputB}</text>
      </g>

      <path d="M 110 90 L 230 90 L 230 120" fill="none" stroke="${colorWireA}" stroke-width="3" filter="url(#glow)" />
      <path d="M 110 190 L 230 190 L 230 160" fill="none" stroke="${colorWireB}" stroke-width="3" filter="url(#glow)" />

      <g transform="translate(210, 110)" cursor="pointer" id="node-gate">
        <rect x="0" y="0" width="100" height="60" rx="10" fill="#312e81" stroke="#818cf8" stroke-width="2" filter="url(#glow)" />
        <text x="50" y="32" text-anchor="middle" fill="#a5b4fc" font-family="monospace" font-size="15" font-weight="bold">${selectedGate}</text>
        <text x="50" y="48" text-anchor="middle" fill="#6366f1" font-family="monospace" font-size="9">(Click to Change)</text>
      </g>

      <path d="M 310 140 L 410 140" fill="none" stroke="${colorWireOut}" stroke-width="4" filter="url(#glow)" />

      <g transform="translate(410, 105)" id="node-target">
        <rect x="0" y="0" width="100" height="70" rx="12" fill="${isLevelPassed ? '#14532d' : '#450a0a'}" stroke="${colorWireOut}" stroke-width="3" filter="url(#glow)"/>
        <text x="50" y="32" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="bold">CPU CORE</text>
        <text x="50" y="52" text-anchor="middle" fill="${isLevelPassed ? '#4ade80' : '#f87171'}" font-family="monospace" font-size="14" font-weight="bold">OUTPUT: ${gateOutput}</text>
      </g>
    `;

    const switchA = document.getElementById('node-switch-a');
    const switchB = document.getElementById('node-switch-b');
    const gateNode = document.getElementById('node-gate');

    if (switchA) {
      switchA.addEventListener('click', () => {
        inputA = inputA ? 0 : 1;
        playSynthBeep(inputA ? 440 : 330);
        renderCircuitSVG();
        checkLevelProgress();
      });
    }

    if (switchB) {
      switchB.addEventListener('click', () => {
        inputB = inputB ? 0 : 1;
        playSynthBeep(inputB ? 520 : 390);
        renderCircuitSVG();
        checkLevelProgress();
      });
    }

    if (gateNode) {
      gateNode.addEventListener('click', () => {
        const gates = ['AND', 'OR', 'XOR', 'NAND', 'NOR'];
        const idx = gates.indexOf(selectedGate);
        selectedGate = gates[(idx + 1) % gates.length];
        playSynthBeep(660, 'triangle');
        renderCircuitSVG();
        checkLevelProgress();
      });
    }
  }

  function checkLevelProgress() {
    const gateOutput = evaluateGate(selectedGate, inputA, inputB);
    let targetOutput = 1;
    let targetGateRequired = 'AND';

    if (currentLevel === 1) { targetGateRequired = 'AND'; targetOutput = 1; }
    else if (currentLevel === 2) { targetGateRequired = 'XOR'; targetOutput = 1; }
    else { targetGateRequired = 'NOR'; targetOutput = 1; }

    if (gateOutput === targetOutput && selectedGate === targetGateRequired) {
      playSynthBeep(880, 'square');
      setTimeout(() => {
        if (currentLevel < 3) {
          currentLevel++;
          inputA = 0; inputB = 0;
          renderCircuitSVG();
        }
      }, 800);
    }
  }


  // --- 5. GAME 2: Neon Cyber-Pong ---
  let isPongInited = false;
  let pongAnimId = null;

  function initNeonPongGame() {
    const canvas = document.getElementById('pong-canvas');
    const startOverlay = document.getElementById('pong-start-overlay');
    const startBtn = document.getElementById('btn-pong-start');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const scorePlayerEl = document.getElementById('pong-score-player');
    const scoreAiEl = document.getElementById('pong-score-ai');

    let playerScore = 0;
    let aiScore = 0;
    let isRunning = false;

    const paddleWidth = 12;
    const paddleHeight = 70;
    let playerY = canvas.height / 2 - paddleHeight / 2;
    let aiY = canvas.height / 2 - paddleHeight / 2;

    let ballX = canvas.width / 2;
    let ballY = canvas.height / 2;
    let ballSpeedX = 5;
    let ballSpeedY = 3;
    const ballRadius = 7;

    let particles = [];

    function resetBall(direction = 1) {
      ballX = canvas.width / 2;
      ballY = canvas.height / 2;
      ballSpeedX = 5 * direction;
      ballSpeedY = (Math.random() - 0.5) * 6;
    }

    function createExplosion(x, y, color) {
      for (let i = 0; i < 15; i++) {
        particles.push({
          x, y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          radius: Math.random() * 3 + 1,
          color,
          alpha: 1
        });
      }
    }

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
      playerY = Math.max(0, Math.min(canvas.height - paddleHeight, mouseY - paddleHeight / 2));
    });

    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const touchY = (e.touches[0].clientY - rect.top) * (canvas.height / rect.height);
        playerY = Math.max(0, Math.min(canvas.height - paddleHeight, touchY - paddleHeight / 2));
      }
    });

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        startOverlay.style.display = 'none';
        isRunning = true;
        playerScore = 0;
        aiScore = 0;
        if (scorePlayerEl) scorePlayerEl.textContent = '0';
        if (scoreAiEl) scoreAiEl.textContent = '0';
        resetBall();
        if (!pongAnimId) gameLoop();
      });
    }

    function gameLoop() {
      if (!isRunning) return;

      ballX += ballSpeedX;
      ballY += ballSpeedY;

      if (ballY - ballRadius <= 0 || ballY + ballRadius >= canvas.height) {
        ballSpeedY = -ballSpeedY;
        createExplosion(ballX, ballY, '#38bdf8');
        playSynthBeep(300);
      }

      const aiCenter = aiY + paddleHeight / 2;
      if (aiCenter < ballY - 15) aiY += 3.8;
      else if (aiCenter > ballY + 15) aiY -= 3.8;
      aiY = Math.max(0, Math.min(canvas.height - paddleHeight, aiY));

      if (ballX - ballRadius <= 25 && ballY >= playerY && ballY <= playerY + paddleHeight) {
        ballSpeedX = Math.abs(ballSpeedX) + 0.3;
        const deltaY = ballY - (playerY + paddleHeight / 2);
        ballSpeedY = deltaY * 0.25;
        createExplosion(ballX, ballY, '#38bdf8');
        playSynthBeep(440);
      }

      if (ballX + ballRadius >= canvas.width - 25 && ballY >= aiY && ballY <= aiY + paddleHeight) {
        ballSpeedX = -Math.abs(ballSpeedX) - 0.3;
        const deltaY = ballY - (aiY + paddleHeight / 2);
        ballSpeedY = deltaY * 0.25;
        createExplosion(ballX, ballY, '#f43f5e');
        playSynthBeep(550);
      }

      if (ballX < 0) {
        aiScore++;
        if (scoreAiEl) scoreAiEl.textContent = aiScore;
        createExplosion(0, ballY, '#f43f5e');
        playSynthBeep(180, 'sawtooth');
        resetBall(1);
      } else if (ballX > canvas.width) {
        playerScore++;
        if (scorePlayerEl) scorePlayerEl.textContent = playerScore;
        createExplosion(canvas.width, ballY, '#38bdf8');
        playSynthBeep(750, 'triangle');
        resetBall(-1);
      }

      ctx.fillStyle = 'rgba(9, 9, 11, 0.25)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.strokeStyle = '#27272a';
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.fillRect(15, playerY, paddleWidth, paddleHeight);

      ctx.fillStyle = '#f43f5e';
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 10;
      ctx.fillRect(canvas.width - 27, aiY, paddleWidth, paddleHeight);

      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
      ctx.fill();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.03;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      pongAnimId = requestAnimationFrame(gameLoop);
    }
  }

  if (heroImg) {
    heroImg.src = "assets/aphex_twin.gif";
  }

})();
