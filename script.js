(() => {
  'use strict';

  const DEFAULT_QR_VALUE = 'https://wa.me/218915166502';
  const SECRET_SEQUENCE = 'cyber';

  document.addEventListener('DOMContentLoaded', () => {
    setCurrentYear();
    setupMobileNavigation();
    setupTypingIntro();
    setupServiceCards();
    setupScrollReveal();
    setupTerminalMode();
    setupAssistant();
    setupQrGenerator();
    setupSkillRadar();
    setupSecurityPanel();
    setupCopyButtons();
    setupArchitectureInspector();
  });

  function setCurrentYear() {
    const yearNode = document.getElementById('yearNow');
    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }
  }

  function setupMobileNavigation() {
    const toggle = document.getElementById('mobileNavToggle');
    const nav = document.getElementById('siteNav');
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function setupTypingIntro() {
    const target = document.getElementById('typingText');
    if (!target) {
      return;
    }

    const lines = [
      "Hi, I'm Yosef Elsead.",
      'I build secure, intelligent, and high-performance digital systems.'
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const currentLine = lines[lineIndex];
      target.textContent = currentLine.slice(0, charIndex);

      if (!deleting && charIndex < currentLine.length) {
        charIndex += 1;
        setTimeout(tick, 52);
        return;
      }

      if (!deleting && charIndex >= currentLine.length) {
        deleting = true;
        setTimeout(tick, 1350);
        return;
      }

      if (deleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(tick, 28);
        return;
      }

      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
      setTimeout(tick, 260);
    };

    tick();
  }

  function setupServiceCards() {
    const toggles = Array.from(document.querySelectorAll('.service-toggle'));
    toggles.forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const detailsId = toggle.getAttribute('aria-controls');
        const detailsNode = detailsId ? document.getElementById(detailsId) : null;
        if (!detailsNode) {
          return;
        }

        const card = toggle.closest('.service-card');
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        const next = !expanded;

        toggle.setAttribute('aria-expanded', String(next));
        toggle.textContent = next ? 'Hide technical scope' : 'View technical scope';
        detailsNode.hidden = !next;

        if (card) {
          card.classList.toggle('open', next);
        }
      });
    });
  }

  function setupScrollReveal() {
    const revealNodes = Array.from(document.querySelectorAll('.reveal'));
    if (!revealNodes.length) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealNodes.forEach((node) => node.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -4% 0px'
      }
    );

    revealNodes.forEach((node) => observer.observe(node));
  }

  function setupTerminalMode() {
    const openButton = document.getElementById('openTerminal');
    const closeButton = document.getElementById('closeTerminal');
    const terminalOverlay = document.getElementById('terminalMode');
    const output = document.getElementById('terminalOutput');
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');

    if (!terminalOverlay || !output || !form || !input) {
      return;
    }

    let keyBuffer = '';

    const printLine = (text, type = 'normal') => {
      const line = document.createElement('div');
      line.className = `terminal-line${type === 'normal' ? '' : ` ${type}`}`;
      line.textContent = text;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    };

    const commandOutputs = {
      help: [
        'Available commands:',
        '- help',
        '- whoami',
        '- cat skills.txt',
        '- cat services.txt',
        '- contact --info',
        '- clear'
      ],
      whoami: [
        'Yosef Elsead',
        'Software Engineer | Web & Application Developer',
        'AI & Cybersecurity Enthusiast',
        'Location: Tripoli, Libya'
      ],
      'cat skills.txt': [
        'Core skill matrix:',
        '1. Secure frontend engineering',
        '2. Application architecture and modular JavaScript',
        '3. UI/UX systems and interaction design',
        '4. AI-assisted workflow design',
        '5. Cybersecurity-focused implementation'
      ],
      'cat services.txt': [
        'Services:',
        '1. Professional Website Design',
        '2. Custom Software Development',
        '3. Web & Application UI/UX Design',
        '4. QR Code Generation Systems',
        '5. Business Card Design',
        '6. Clinic Management Systems',
        '7. POS (Cashier) Systems',
        '8. Custom Digital Business Solutions'
      ],
      'contact --info': [
        'Email: elseadyosef56@gmail.com',
        'Gmail compose: https://mail.google.com/mail/?view=cm&to=elseadyosef56@gmail.com',
        'WhatsApp: https://wa.me/218915166502',
        'Phone: 0915166502',
        'Location: Tripoli, Libya'
      ]
    };

    const executeCommand = (rawValue) => {
      const command = rawValue.trim().toLowerCase();
      if (!command) {
        return;
      }

      printLine(`$ ${rawValue}`, 'command');

      if (command === 'clear') {
        output.textContent = '';
        return;
      }

      const response = commandOutputs[command];
      if (response) {
        response.forEach((line) => printLine(line));
        return;
      }

      printLine('Command not recognized. Type help to list available commands.', 'error');
    };

    const openTerminal = () => {
      terminalOverlay.classList.add('is-open');
      terminalOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      input.focus();
    };

    const closeTerminal = () => {
      terminalOverlay.classList.remove('is-open');
      terminalOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    if (openButton) {
      openButton.addEventListener('click', openTerminal);
    }

    if (closeButton) {
      closeButton.addEventListener('click', closeTerminal);
    }

    terminalOverlay.addEventListener('click', (event) => {
      if (event.target === terminalOverlay) {
        closeTerminal();
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      executeCommand(input.value);
      input.value = '';
    });

    document.addEventListener('keydown', (event) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'y') {
        event.preventDefault();
        openTerminal();
        return;
      }

      if (event.key === 'Escape' && terminalOverlay.classList.contains('is-open')) {
        closeTerminal();
        return;
      }

      if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
        keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-SECRET_SEQUENCE.length);
        if (keyBuffer === SECRET_SEQUENCE) {
          openTerminal();
          keyBuffer = '';
        }
      }
    });

    printLine('Cyber terminal initialized. Type help for available commands.');
  }

  function setupAssistant() {
    const loadButton = document.getElementById('loadAssistant');
    const log = document.getElementById('assistantLog');
    const form = document.getElementById('assistantForm');
    const input = document.getElementById('assistantInput');
    const sendButton = document.getElementById('assistantSend');

    if (!loadButton || !log || !form || !input || !sendButton) {
      return;
    }

    const knowledge = {
      skills: [
        'Secure web engineering',
        'Custom software architecture',
        'Web and application UI/UX design',
        'AI workflow integration',
        'Cybersecurity-oriented implementation'
      ],
      services: {
        website: 'Professional Website Design for premium responsive experiences.',
        software: 'Custom Software Development for business-specific operations.',
        uiux: 'Web & Application UI/UX Design with enterprise usability focus.',
        qr: 'QR Code Generation Systems for operational and client workflows.',
        card: 'Business Card Design with strong brand identity direction.',
        clinic: 'Clinic Management Systems for appointments and records.',
        pos: 'POS (Cashier) Systems for sales and inventory flow.',
        digital: 'Custom Digital Business Solutions from concept to deployment.'
      },
      contact: {
        email: 'elseadyosef56@gmail.com',
        gmail: 'https://mail.google.com/mail/?view=cm&to=elseadyosef56@gmail.com',
        whatsapp: 'https://wa.me/218915166502'
      }
    };

    let isLoaded = false;

    const appendMessage = (role, message) => {
      const messageNode = document.createElement('div');
      messageNode.className = `assistant-msg ${role}`;
      messageNode.textContent = message;
      log.appendChild(messageNode);
      log.scrollTop = log.scrollHeight;
    };

    const getReply = (query) => {
      const q = query.toLowerCase();

      const serviceMap = [
        { keys: ['website', 'site', 'web design'], reply: knowledge.services.website },
        { keys: ['software', 'system development'], reply: knowledge.services.software },
        { keys: ['ui', 'ux', 'interface'], reply: knowledge.services.uiux },
        { keys: ['qr'], reply: knowledge.services.qr },
        { keys: ['business card', 'card design'], reply: knowledge.services.card },
        { keys: ['clinic', 'medical'], reply: knowledge.services.clinic },
        { keys: ['pos', 'cashier'], reply: knowledge.services.pos },
        { keys: ['digital solution', 'custom solution'], reply: knowledge.services.digital }
      ];

      if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('expertise')) {
        return `Yosef's core skills: ${knowledge.skills.join(', ')}.`;
      }

      if (q.includes('services') || q.includes('offer')) {
        return `Available services: ${Object.values(knowledge.services).join(' ')}`;
      }

      for (const item of serviceMap) {
        if (item.keys.some((key) => q.includes(key))) {
          return item.reply;
        }
      }

      if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('hire')) {
        return `Contact Yosef via Gmail compose: ${knowledge.contact.gmail} or WhatsApp: ${knowledge.contact.whatsapp}.`;
      }

      return 'I can answer only about Yosef skills, services, and project collaboration details.';
    };

    loadButton.addEventListener('click', () => {
      if (isLoaded) {
        input.focus();
        return;
      }

      loadButton.disabled = true;
      loadButton.textContent = 'Initializing...';

      window.setTimeout(() => {
        isLoaded = true;
        input.disabled = false;
        sendButton.disabled = false;
        loadButton.textContent = 'Assistant Ready';
        appendMessage('bot', 'Assistant initialized. Ask about skills, services, or collaboration flow.');
        input.focus();
      }, 450);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value || !isLoaded) {
        return;
      }

      appendMessage('user', value);
      input.value = '';

      window.setTimeout(() => {
        appendMessage('bot', getReply(value));
      }, 280);
    });
  }

  function setupQrGenerator() {
    const canvas = document.getElementById('qrCanvas');
    const input = document.getElementById('qrInput');
    const button = document.getElementById('generateQr');

    if (!canvas || !input || !button) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const renderQr = (value) => {
      const text = value.trim() || DEFAULT_QR_VALUE;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (typeof window.qrcode !== 'function') {
        drawQrFallback(ctx, canvas.width, text);
        return;
      }

      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(text);
        qr.make();
        drawQrMatrix(ctx, canvas.width, qr);
      } catch (_error) {
        drawQrFallback(ctx, canvas.width, text);
      }
    };

    button.addEventListener('click', () => {
      renderQr(input.value);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        renderQr(input.value);
      }
    });

    renderQr(input.value);
  }

  function drawQrMatrix(ctx, size, qrInstance) {
    const moduleCount = qrInstance.getModuleCount();
    const quietZone = 4;
    const total = moduleCount + quietZone * 2;
    const cell = Math.floor(size / total);
    const drawSize = cell * total;
    const offset = Math.floor((size - drawSize) / 2);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = '#05080f';
    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {
        if (qrInstance.isDark(row, col)) {
          ctx.fillRect(
            offset + (col + quietZone) * cell,
            offset + (row + quietZone) * cell,
            cell,
            cell
          );
        }
      }
    }
  }

  function drawQrFallback(ctx, size, value) {
    const matrixSize = 29;
    const matrix = createPseudoMatrix(value, matrixSize);
    const cell = Math.floor(size / matrixSize);
    const offset = Math.floor((size - cell * matrixSize) / 2);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#05080f';

    for (let y = 0; y < matrixSize; y += 1) {
      for (let x = 0; x < matrixSize; x += 1) {
        if (matrix[y][x]) {
          ctx.fillRect(offset + x * cell, offset + y * cell, cell, cell);
        }
      }
    }
  }

  function createPseudoMatrix(value, size) {
    const matrix = Array.from({ length: size }, () => Array(size).fill(false));
    const reserve = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (x, y) => {
      for (let row = -1; row <= 7; row += 1) {
        for (let col = -1; col <= 7; col += 1) {
          const yy = y + row;
          const xx = x + col;
          if (yy < 0 || yy >= size || xx < 0 || xx >= size) {
            continue;
          }
          reserve[yy][xx] = true;
          const inBorder = row >= 0 && row <= 6 && col >= 0 && col <= 6;
          if (!inBorder) {
            matrix[yy][xx] = false;
            continue;
          }
          const isEdge = row === 0 || row === 6 || col === 0 || col === 6;
          const isCenter = row >= 2 && row <= 4 && col >= 2 && col <= 4;
          matrix[yy][xx] = isEdge || isCenter;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    for (let i = 8; i < size - 8; i += 1) {
      reserve[6][i] = true;
      reserve[i][6] = true;
      matrix[6][i] = i % 2 === 0;
      matrix[i][6] = i % 2 === 0;
    }

    const bytes = Array.from(new TextEncoder().encode(value));
    if (!bytes.length) {
      bytes.push(0);
    }

    let bitIndex = 0;
    let upward = true;

    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) {
        col -= 1;
      }

      for (let step = 0; step < size; step += 1) {
        const row = upward ? size - 1 - step : step;

        for (let dx = 0; dx < 2; dx += 1) {
          const currentCol = col - dx;
          if (reserve[row][currentCol]) {
            continue;
          }

          const byte = bytes[Math.floor(bitIndex / 8) % bytes.length];
          const bit = (byte >> (7 - (bitIndex % 8))) & 1;
          matrix[row][currentCol] = Boolean(bit ^ ((row + currentCol) % 2));
          bitIndex += 1;
        }
      }

      upward = !upward;
    }

    return matrix;
  }

  function setupSkillRadar() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const labels = ['Security', 'Web', 'Apps', 'AI', 'UI/UX', 'Scale'];
    const values = [95, 93, 91, 88, 90, 87];

    const draw = (progress) => {
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2 + 8;
      const radius = Math.min(width, height) * 0.3;
      const steps = 5;

      ctx.clearRect(0, 0, width, height);

      for (let level = 1; level <= steps; level += 1) {
        const levelRadius = radius * (level / steps);
        drawPolygon(ctx, cx, cy, labels.length, levelRadius, '#30486f', 0.8);
      }

      for (let i = 0; i < labels.length; i += 1) {
        const angle = axisAngle(i, labels.length);
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = 'rgba(90, 163, 255, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const labelX = cx + Math.cos(angle) * (radius + 20);
        const labelY = cy + Math.sin(angle) * (radius + 20);
        ctx.fillStyle = '#b9c6e5';
        ctx.font = '12px JetBrains Mono';
        ctx.textAlign = labelX < cx - 10 ? 'right' : labelX > cx + 10 ? 'left' : 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labels[i], labelX, labelY);
      }

      ctx.beginPath();
      values.forEach((value, index) => {
        const angle = axisAngle(index, labels.length);
        const distance = radius * ((value / 100) * progress);
        const x = cx + Math.cos(angle) * distance;
        const y = cy + Math.sin(angle) * distance;

        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(56, 247, 208, 0.22)';
      ctx.strokeStyle = 'rgba(56, 247, 208, 0.9)';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    };

    const animateRadar = () => {
      let frame = 0;
      const totalFrames = 58;

      const drawFrame = () => {
        frame += 1;
        const progress = Math.min(frame / totalFrames, 1);
        draw(easeOutCubic(progress));

        if (frame < totalFrames) {
          window.requestAnimationFrame(drawFrame);
        }
      };

      drawFrame();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      draw(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateRadar();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(canvas);
  }

  function drawPolygon(ctx, cx, cy, sides, radius, color, opacity) {
    ctx.beginPath();
    for (let i = 0; i < sides; i += 1) {
      const angle = axisAngle(i, sides);
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function axisAngle(index, total) {
    return (Math.PI * 2 * index) / total - Math.PI / 2;
  }

  function easeOutCubic(value) {
    return 1 - Math.pow(1 - value, 3);
  }

  function setupSecurityPanel() {
    const httpsStatus = document.getElementById('httpsStatus');
    const cspStatus = document.getElementById('cspStatus');

    if (httpsStatus) {
      if (window.location.protocol === 'https:') {
        httpsStatus.textContent = 'Secure';
      } else {
        httpsStatus.textContent = 'Local/HTTP';
        httpsStatus.classList.add('insecure');
      }
    }

    if (cspStatus) {
      const csp = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      if (csp && csp.getAttribute('content') && csp.getAttribute('content').includes("default-src 'self'")) {
        cspStatus.textContent = 'Active';
      } else {
        cspStatus.textContent = 'Missing';
        cspStatus.classList.add('insecure');
      }
    }
  }

  function setupCopyButtons() {
    const copyButtons = Array.from(document.querySelectorAll('.copy-btn'));
    copyButtons.forEach((button) => {
      const original = button.textContent;

      button.addEventListener('click', async () => {
        const fromData = button.getAttribute('data-copy');
        const fromTarget = button.getAttribute('data-copy-target');
        let payload = fromData || '';

        if (!payload && fromTarget) {
          const target = document.getElementById(fromTarget);
          if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
            payload = target.value;
          } else if (target) {
            payload = target.textContent || '';
          }
        }

        if (!payload) {
          return;
        }

        const copied = await copyText(payload);
        button.textContent = copied ? 'Copied' : 'Copy failed';

        window.setTimeout(() => {
          button.textContent = original;
        }, 1400);
      });
    });
  }

  async function copyText(value) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return true;
      }

      const fallbackInput = document.createElement('textarea');
      fallbackInput.value = value;
      fallbackInput.setAttribute('readonly', 'true');
      fallbackInput.style.position = 'fixed';
      fallbackInput.style.top = '-9999px';
      document.body.appendChild(fallbackInput);
      fallbackInput.select();
      const success = document.execCommand('copy');
      document.body.removeChild(fallbackInput);
      return success;
    } catch (_error) {
      return false;
    }
  }

  function setupArchitectureInspector() {
    const nodes = Array.from(document.querySelectorAll('.arch-node'));
    const info = document.getElementById('architectureInfo');

    if (!nodes.length || !info) {
      return;
    }

    const descriptions = {
      client: 'Client layer: responsive rendering for desktop and mobile browsers.',
      ui: 'UI layer: semantic components with glassmorphism and accessibility contrast.',
      logic: 'Logic layer: typed interactions for services, animations, and utilities.',
      security: 'Security layer: CSP, safe text rendering, and static hardening controls.',
      assistant: 'Assistant layer: local JSON response engine with controlled scope.',
      terminal: 'Terminal layer: simulated command interface with strict command mapping.',
      deploy: 'Deployment layer: static bundle optimized for GitHub Pages or Netlify.'
    };

    const activateNode = (node) => {
      nodes.forEach((entry) => entry.classList.remove('active'));
      node.classList.add('active');
      const key = node.getAttribute('data-node') || '';
      info.textContent = descriptions[key] || 'Node data unavailable.';
    };

    nodes.forEach((node) => {
      node.addEventListener('click', () => activateNode(node));
    });

    activateNode(nodes[0]);
  }
})();
