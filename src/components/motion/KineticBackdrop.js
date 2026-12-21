import React, { useEffect, useRef } from "react";
import { Box, useTheme } from "@mui/material";

/**
 * Interactive Kinetic Blueprint Backdrop
 * Custom lightweight HTML5 canvas constellation + clean architectural dot/grid layer.
 * Crisp and understated in light mode; luminous cyan/violet constellation in dark mode.
 */
function KineticBackdrop() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const mouse = { x: -9999, y: -9999, active: false };
    const NODE_COUNT = Math.min(44, Math.max(20, Math.floor((width * height) / 34000)));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: 1.3 + (i % 3) * 0.65,
      phase: Math.random() * Math.PI * 2,
      hue: i % 3 === 0 ? "cyan" : i % 3 === 1 ? "violet" : "amber",
    }));

    const colorFor = (hue, alpha) => {
      if (isDark) {
        if (hue === "cyan") return `rgba(34, 211, 238, ${alpha})`;
        if (hue === "violet") return `rgba(139, 92, 246, ${alpha})`;
        return `rgba(245, 176, 65, ${alpha})`;
      }
      if (hue === "cyan") return `rgba(14, 116, 144, ${alpha})`;
      if (hue === "violet") return `rgba(109, 40, 217, ${alpha})`;
      return `rgba(180, 83, 9, ${alpha})`;
    };

    const handleMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    let tick = 0;
    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          240
        );
        grad.addColorStop(
          0,
          isDark ? "rgba(34, 211, 238, 0.085)" : "rgba(14, 116, 144, 0.055)"
        );
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mouse.x - 240, mouse.y - 240, 480, 480);
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              n.x += (dx / dist) * 0.22;
              n.y += (dy / dist) * 0.22;
            }
          }
        }

        const pulse = 0.65 + 0.35 * Math.sin(tick * 2 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(n.hue, (isDark ? 0.52 : 0.32) * pulse);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (isDark ? 0.14 : 0.085);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isDark
              ? `rgba(148, 163, 184, ${alpha})`
              : `rgba(100, 116, 139, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const cDist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (cDist < 160) {
            const alpha = (1 - cDist / 160) * (isDark ? 0.34 : 0.22);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = colorFor(n.hue, alpha);
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Crisp subtle dot matrix in light mode; blueprint grid in dark mode */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: isDark
            ? "linear-gradient(rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.045) 1px, transparent 1px)"
            : "radial-gradient(rgba(15,23,42,0.09) 1px, transparent 1px)",
          backgroundSize: isDark ? "56px 56px" : "28px 28px",
          maskImage:
            "radial-gradient(ellipse 95% 85% at 50% 25%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 85% at 50% 25%, black 35%, transparent 100%)",
        }}
      />

      {/* Ambient gradient washes */}
      <Box
        sx={{
          position: "absolute",
          top: "-18%",
          left: "-10%",
          width: "55vw",
          height: "55vw",
          maxWidth: 780,
          maxHeight: 780,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 68%)"
            : "radial-gradient(circle, rgba(14,165,233,0.11) 0%, transparent 68%)",
          filter: "blur(60px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-15%",
          right: "-10%",
          width: "50vw",
          height: "50vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 68%)"
            : "radial-gradient(circle, rgba(109,40,217,0.09) 0%, transparent 68%)",
          filter: "blur(60px)",
        }}
      />

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </Box>
  );
}

export default KineticBackdrop;
