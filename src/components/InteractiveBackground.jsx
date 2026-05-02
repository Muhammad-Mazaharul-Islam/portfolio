import React, { useEffect, useRef } from "react";

/**
 * Interactive particle network that reacts to the mouse.
 */
const InteractiveBackground = () => {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const particlesRef = useRef([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const ACCENT = "255, 46, 46";
    const BASE = "234, 234, 234";

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(
        110,
        Math.max(45, Math.floor((rect.width * rect.height) / 16000))
      );

      const arr = [];
      for (let i = 0; i < target; i += 1) {
        arr.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.2 + 0.6,
        });
      }
      particlesRef.current = arr;
    };

    setup();

    const handleResize = () => setup();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };

    const handleTouch = (e) => {
      if (!e.touches?.[0]) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.touches[0].clientX - rect.left;
      mouseRef.current.y = e.touches[0].clientY - rect.top;
      mouseRef.current.active = true;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("touchend", handleLeave);

    const MAX_LINK_DIST = 130;
    const MOUSE_RADIUS = 160;

    const render = () => {
      const { w, h } = sizeRef.current;
      const particles = particlesRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mouseActive = mouseRef.current.active;

      ctx.clearRect(0, 0, w, h);

      if (mouseActive) {
        const grd = ctx.createRadialGradient(mx, my, 0, mx, my, 240);
        grd.addColorStop(0, `rgba(${ACCENT}, 0.18)`);
        grd.addColorStop(0.5, `rgba(${ACCENT}, 0.06)`);
        grd.addColorStop(1, "rgba(255,46,46,0)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (mouseActive) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const d2 = dx * dx + dy * dy;
          const r2 = MOUSE_RADIUS * MOUSE_RADIUS;
          if (d2 < r2) {
            const d = Math.sqrt(d2) || 1;
            const force = (1 - d / MOUSE_RADIUS) * 0.06;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;

          if (d2 < MAX_LINK_DIST * MAX_LINK_DIST) {
            const d = Math.sqrt(d2);
            const alpha = 1 - d / MAX_LINK_DIST;

            let useAccent = false;
            if (mouseActive) {
              const mdx = (a.x + b.x) / 2 - mx;
              const mdy = (a.y + b.y) / 2 - my;
              if (mdx * mdx + mdy * mdy < MOUSE_RADIUS * MOUSE_RADIUS) {
                useAccent = true;
              }
            }

            ctx.strokeStyle = useAccent
              ? `rgba(${ACCENT}, ${alpha * 0.45})`
              : `rgba(${BASE}, ${alpha * 0.08})`;
            ctx.lineWidth = useAccent ? 0.8 : 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let near = false;

        if (mouseActive) {
          const dx = p.x - mx;
          const dy = p.y - my;
          if (dx * dx + dy * dy < MOUSE_RADIUS * MOUSE_RADIUS) near = true;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = near ? `rgba(${ACCENT}, 0.95)` : `rgba(${BASE}, 0.55)`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("touchend", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full"
      style={{ display: "block" }}
    />
  );
};

export default InteractiveBackground;
