import React, { useEffect, useRef } from "react";

const DualLayerCyanPurpleBackground = () => {
  const mainCanvasRef = useRef(null);
  const gridCanvasRef = useRef(null);

  useEffect(() => {
    const mainCanvas = mainCanvasRef.current;
    const gridCanvas = gridCanvasRef.current;

    if (!mainCanvas || !gridCanvas) return;

    const mainCtx = mainCanvas.getContext("2d", { alpha: false });
    const gridCtx = gridCanvas.getContext("2d", { alpha: true });

    if (!mainCtx || !gridCtx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let time = 0;
    let isVisible = !document.hidden;
    let isRunning = false;
    let destroyed = false;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      vx: 0,
      vy: 0,
      speed: 0,
    };

    const scroll = {
      y: 0,
      targetY: window.scrollY || 0,
    };

    let nodes = [];
    let dustParticles = [];
    let pulses = [];
    let ripples = [];
    let cursorTrail = [];

    const MAX_TRAIL = 80;
    const MAX_RIPPLES = 8;
    const MAX_PULSES = 10;
    const CONNECTION_DISTANCE = 160;
    const MOUSE_RADIUS = 160;
    const SPOT_RADIUS = 260;

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    const handleClick = (e) => {
      if (prefersReducedMotion || !isVisible) return;
      if (e.clientX < 0 || e.clientX > width || e.clientY < 0 || e.clientY > height) return;

      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }

      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 180 + Math.random() * 50,
        alpha: 0.4,
        speed: 2.8,
      });
    };

    const handleScroll = () => {
      scroll.targetY = window.scrollY || window.pageYOffset || 0;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) startAnimation();
      else stopAnimation();
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        cursorTrail = [];
        ripples = [];
        pulses = [];
      }
      stopAnimation();
      renderStaticFrame();
      startAnimation();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;

      [mainCanvas, gridCanvas].forEach((canvas) => {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      });

      mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gridCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initScene();
      renderStaticFrame();
    };

    const initScene = () => {
      nodes = [];
      dustParticles = [];
      pulses = [];
      ripples = [];
      cursorTrail = [];

      const area = width * height;
      const count = Math.min(70, Math.max(40, Math.floor(area / 20000)));
      const dustCount = Math.min(90, Math.floor(area / 15000));

      // Initialize primary nodes (stars)
      for (let i = 0; i < count; i++) {
        const depth = Math.random();
        const colorType = depth > 0.7 ? "cyan" : depth > 0.35 ? "purple" : "magenta";
        
        const color =
          colorType === "cyan"
            ? "rgba(56, 189, 248, "
            : colorType === "purple"
            ? "rgba(168, 85, 247, "
            : "rgba(217, 70, 239, ";

        const baseX = Math.random() * width;
        const baseY = Math.random() * (height + 200);

        nodes.push({
          baseX,
          baseY,
          x: baseX,
          y: baseY % Math.max(height, 1),
          size: 1.1 + depth * 1.5,
          angle: Math.random() * Math.PI * 2,
          speed: 0.0004 + (1 - depth) * 0.0008,
          depth,
          parallaxFactor: 0.03 + depth * 0.15,
          colorType,
          color,
        });
      }

      // Initialize ambient space dust (subtle background stars) with reduced opacity
      for (let i = 0; i < dustCount; i++) {
        dustParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.1 + 0.2,
          alpha: Math.random() * 0.2 + 0.03, // Opacity reduced here
          speedY: (Math.random() - 0.5) * 0.2,
          speedX: (Math.random() - 0.5) * 0.2,
          pulseSpeed: Math.random() * 0.02 + 0.01,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const updateNodes = () => {
      const scrollOffset = scroll.y * 0.05;

      nodes.forEach((node) => {
        if (!prefersReducedMotion) {
          node.angle += node.speed;
          const floatX = Math.sin(node.angle + time * 0.0003) * 24;
          const floatY = Math.cos(node.angle * 0.9 + time * 0.0003) * 24;

          let y = node.baseY + floatY - scrollOffset * node.parallaxFactor;
          const range = height + 200;
          y = ((y % range) + range) % range - 100;

          node.x = node.baseX + floatX;
          node.y = y;

          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const distance = Math.hypot(dx, dy);

          if (distance < MOUSE_RADIUS && distance > 0) {
            const force = (1 - distance / MOUSE_RADIUS) * (5 * node.depth);
            node.x -= (dx / distance) * force;
            node.y -= (dy / distance) * force;
          }
        } else {
          node.x = node.baseX;
          node.y = ((node.baseY % (height + 200)) + height + 200) % (height + 200) - 100;
        }
      });

      dustParticles.forEach((dust) => {
        if (!prefersReducedMotion) {
          dust.x += dust.speedX;
          dust.y += dust.speedY;

          if (dust.x < 0) dust.x = width;
          if (dust.x > width) dust.x = 0;
          if (dust.y < 0) dust.y = height;
          if (dust.y > height) dust.y = 0;
        }
      });
    };

    const drawBackground = () => {
      const bgGradient = mainCtx.createLinearGradient(0, 0, 0, height);
      bgGradient.addColorStop(0, "#030008");
      bgGradient.addColorStop(0.5, "#050212");
      bgGradient.addColorStop(1, "#020106");

      mainCtx.fillStyle = bgGradient;
      mainCtx.fillRect(0, 0, width, height);

      const pX = width * 0.25 + Math.sin(time * 0.001) * 40;
      const pY = height * 0.2 + (mouse.x > 0 ? (mouse.x - width / 2) * 0.01 : 0);
      
      const orb1 = mainCtx.createRadialGradient(pX, pY, 0, pX, pY, width * 0.5);
      orb1.addColorStop(0, "rgba(139, 92, 246, 0.1)");
      orb1.addColorStop(0.5, "rgba(88, 28, 135, 0.03)");
      orb1.addColorStop(1, "rgba(3, 0, 8, 0)");

      mainCtx.fillStyle = orb1;
      mainCtx.fillRect(0, 0, width, height);

      const cX = width * 0.75 - Math.cos(time * 0.001) * 40;
      const cY = height * 0.75 - scroll.y * 0.03;

      const orb2 = mainCtx.createRadialGradient(cX, cY, 0, cX, cY, width * 0.45);
      orb2.addColorStop(0, "rgba(14, 165, 233, 0.06)");
      orb2.addColorStop(0.5, "rgba(217, 70, 239, 0.02)");
      orb2.addColorStop(1, "rgba(3, 0, 8, 0)");

      mainCtx.fillStyle = orb2;
      mainCtx.fillRect(0, 0, width, height);

      if (mouse.x > 0 && mouse.y > 0) {
        const mouseGlow = mainCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, SPOT_RADIUS);
        mouseGlow.addColorStop(0, "rgba(56, 189, 248, 0.07)");
        mouseGlow.addColorStop(0.4, "rgba(168, 85, 247, 0.03)");
        mouseGlow.addColorStop(1, "rgba(3, 0, 8, 0)");

        mainCtx.fillStyle = mouseGlow;
        mainCtx.fillRect(0, 0, width, height);
      }

      // Draw ambient dust with reduced opacity
      dustParticles.forEach((dust) => {
        const currentAlpha = dust.alpha + Math.sin(time * dust.pulseSpeed + dust.pulseOffset) * 0.05;
        mainCtx.fillStyle = `rgba(186, 230, 253, ${Math.max(0, currentAlpha)})`;
        mainCtx.beginPath();
        mainCtx.arc(dust.x, dust.y, dust.size, 0, Math.PI * 2);
        mainCtx.fill();
      });
    };

    const drawRipples = () => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += ripple.speed;
        ripple.alpha *= 0.93;

        if (ripple.alpha < 0.005 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        mainCtx.strokeStyle = `rgba(56, 189, 248, ${ripple.alpha})`;
        mainCtx.lineWidth = 1.2;
        mainCtx.beginPath();
        mainCtx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        mainCtx.stroke();
      }
    };

    const drawCursorTrail = () => {
      for (let i = cursorTrail.length - 1; i >= 0; i--) {
        const p = cursorTrail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha *= 0.92;
        p.size *= 0.95;

        if (p.alpha < 0.02 || p.size < 0.2) {
          cursorTrail.splice(i, 1);
          continue;
        }

        mainCtx.fillStyle = `${p.color}${p.alpha})`;
        mainCtx.beginPath();
        mainCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        mainCtx.fill();
      }
    };

    const drawConnections = () => {
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distSq = dx * dx + dy * dy;

          if (distSq > CONNECTION_DISTANCE * CONNECTION_DISTANCE) continue;

          const distance = Math.sqrt(distSq);
          const alpha = (1 - distance / CONNECTION_DISTANCE) * 0.12 * node.depth; // Subtler connection lines

          const gradient = mainCtx.createLinearGradient(node.x, node.y, other.x, other.y);
          gradient.addColorStop(0, `rgba(56, 189, 248, ${alpha})`);
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${alpha})`);
          gradient.addColorStop(1, `rgba(217, 70, 239, ${alpha})`);

          mainCtx.strokeStyle = gradient;
          mainCtx.lineWidth = 0.8;
          mainCtx.beginPath();
          mainCtx.moveTo(node.x, node.y);
          mainCtx.lineTo(other.x, other.y);
          mainCtx.stroke();

          if (!prefersReducedMotion && pulses.length < MAX_PULSES && Math.random() < 0.0003) {
            pulses.push({
              fromX: node.x,
              fromY: node.y,
              toX: other.x,
              toY: other.y,
              progress: 0,
              speed: 0.012 + Math.random() * 0.01,
              color: node.colorType === "cyan" ? "rgba(186, 230, 253, " : "rgba(243, 232, 255, ",
            });
          }
        }

        const dxMouse = node.x - mouse.x;
        const dyMouse = node.y - mouse.y;
        const mouseDist = Math.hypot(dxMouse, dyMouse);

        if (mouseDist < MOUSE_RADIUS) {
          const alpha = (1 - mouseDist / MOUSE_RADIUS) * 0.2;
          mainCtx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          mainCtx.lineWidth = 0.9;
          mainCtx.beginPath();
          mainCtx.moveTo(node.x, node.y);
          mainCtx.lineTo(mouse.x, mouse.y);
          mainCtx.stroke();
        }
      }
    };

    const drawNodes = () => {
      nodes.forEach((node) => {
        // Reduced base opacity for nodes so they look subtle and non-distracting
        const alpha = 0.35 + node.depth * 0.3;
        
        // Soft outer glow halo (toned down)
        mainCtx.fillStyle = `${node.color}${alpha * 0.2})`;
        mainCtx.beginPath();
        mainCtx.arc(node.x, node.y, node.size * 2, 0, Math.PI * 2);
        mainCtx.fill();

        // Core dot
        mainCtx.fillStyle = `${node.color}${alpha})`;
        mainCtx.beginPath();
        mainCtx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        mainCtx.fill();
      });
    };

    const drawPulses = () => {
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          pulses.splice(i, 1);
          continue;
        }

        const x = pulse.fromX + (pulse.toX - pulse.fromX) * pulse.progress;
        const y = pulse.fromY + (pulse.toY - pulse.fromY) * pulse.progress;

        mainCtx.fillStyle = `${pulse.color}0.85)`;
        mainCtx.beginPath();
        mainCtx.arc(x, y, 1.6, 0, Math.PI * 2);
        mainCtx.fill();
      }
    };

    const drawGrid = () => {
      gridCtx.clearRect(0, 0, width, height);

      const gridSize = 70;
      // Increased multipliers here to make the grid animation noticeably faster
      const offsetX = prefersReducedMotion ? 0 : (time * 0.22) % gridSize;
      const offsetY = prefersReducedMotion ? 0 : ((scroll.y * 0.02 + time * 0.28) % gridSize);

      const drawLines = (color, widthVal) => {
        gridCtx.strokeStyle = color;
        gridCtx.lineWidth = widthVal;
        gridCtx.beginPath();

        for (let x = -gridSize + offsetX; x <= width + gridSize; x += gridSize) {
          gridCtx.moveTo(x, 0);
          gridCtx.lineTo(x, height);
        }

        for (let y = -gridSize + offsetY; y <= height + gridSize; y += gridSize) {
          gridCtx.moveTo(0, y);
          gridCtx.lineTo(width, y);
        }

        gridCtx.stroke();
      };

      drawLines("rgba(147, 51, 234, 0.025)", 0.6);

      if (mouse.x > 0 && mouse.y > 0) {
        gridCtx.save();
        gridCtx.beginPath();
        gridCtx.arc(mouse.x, mouse.y, SPOT_RADIUS, 0, Math.PI * 2);
        gridCtx.clip();

        drawLines("rgba(56, 189, 248, 0.075)", 0.85);

        gridCtx.fillStyle = "rgba(186, 230, 253, 0.3)";
        for (let x = -gridSize + offsetX; x <= width + gridSize; x += gridSize) {
          for (let y = -gridSize + offsetY; y <= height + gridSize; y += gridSize) {
            const dist = Math.hypot(x - mouse.x, y - mouse.y);
            if (dist < SPOT_RADIUS) {
              gridCtx.beginPath();
              gridCtx.arc(x, y, 1.1, 0, Math.PI * 2);
              gridCtx.fill();
            }
          }
        }

        gridCtx.restore();
      }
    };

    const renderFrame = (animate = true) => {
      if (destroyed || !width || !height) return;

      if (animate && !prefersReducedMotion) {
        const prevX = mouse.x;
        const prevY = mouse.y;

        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;

        mouse.vx = mouse.x - prevX;
        mouse.vy = mouse.y - prevY;
        mouse.speed = Math.hypot(mouse.vx, mouse.vy);

        scroll.y += (scroll.targetY - scroll.y) * 0.06;
        time += 1;

        if (mouse.speed > 0.25 && mouse.x > 0 && Math.random() < 0.6) {
          if (cursorTrail.length >= MAX_TRAIL) cursorTrail.shift();

          cursorTrail.push({
            x: mouse.x + (Math.random() - 0.5) * 12,
            y: mouse.y + (Math.random() - 0.5) * 12,
            size: Math.random() * 2 + 0.8,
            alpha: 0.6,
            vx: (Math.random() - 0.5) * 0.8 + mouse.vx * 0.05,
            vy: (Math.random() - 0.5) * 0.8 + mouse.vy * 0.05,
            color: Math.random() > 0.5 ? "rgba(56, 189, 248, " : "rgba(217, 70, 239, ",
          });
        }
      } else {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
        scroll.y = scroll.targetY;
      }

      updateNodes();
      drawBackground();

      if (!prefersReducedMotion) {
        drawRipples();
        drawCursorTrail();
      }

      drawConnections();
      drawNodes();

      if (!prefersReducedMotion) {
        drawPulses();
      }

      drawGrid();
    };

    const renderStaticFrame = () => renderFrame(false);

    const animate = () => {
      if (destroyed || !isVisible || prefersReducedMotion) {
        isRunning = false;
        animationId = 0;
        return;
      }
      renderFrame(true);
      animationId = requestAnimationFrame(animate);
    };

    function startAnimation() {
      if (destroyed || !isVisible || prefersReducedMotion || isRunning) return;
      isRunning = true;
      animationId = requestAnimationFrame(animate);
    }

    function stopAnimation() {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = 0;
      isRunning = false;
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", handleMotionChange);
    } else {
      reducedMotionQuery.addListener(handleMotionChange);
    }

    resize();
    handleScroll();
    renderStaticFrame();
    startAnimation();

    return () => {
      destroyed = true;
      stopAnimation();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener("change", handleMotionChange);
      } else {
        reducedMotionQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <canvas ref={mainCanvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />
      <canvas ref={gridCanvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(3, 0, 8, 0.65) 100%)",
        }}
      />
    </div>
  );
};

export default DualLayerCyanPurpleBackground;