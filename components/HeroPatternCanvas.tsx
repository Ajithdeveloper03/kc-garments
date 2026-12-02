'use client';

import React, { useEffect, useRef } from 'react';

type ShapeType = 'square' | 'triangle' | 'cross' | 'dot';

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  shape: ShapeType;
  baseRotation: number;
  rotation: number;
  scale: number;
  alpha: number;
}

export default function HeroPatternCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let nodes: GridNode[] = [];
    const spacing = 44;
    const shapes: ShapeType[] = ['square', 'triangle', 'cross', 'dot'];

    const buildGrid = (width: number, height: number) => {
      nodes = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * 3 + c * 5) % shapes.length;
          const bx = c * spacing + (r % 2 === 0 ? 12 : 28);
          const by = r * spacing + 16;
          nodes.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            shape: shapes[idx],
            baseRotation: ((r + c) % 4) * (Math.PI / 8),
            rotation: ((r + c) % 4) * (Math.PI / 8),
            scale: 1,
            alpha: 0.28,
          });
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid(rect.width, rect.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const content = (e.target as HTMLElement | null)?.closest('[data-hero-content]');
      if (!content && x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        mouseRef.current = { x, y, active: true };
      } else {
        mouseRef.current.active = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const drawShape = (node: GridNode, highlight: number) => {
      ctx.save();
      ctx.translate(node.x, node.y);
      ctx.rotate(node.rotation);
      ctx.scale(node.scale, node.scale);

      const r = Math.round(140 + highlight * (169 - 140));
      const g = Math.round(134 + highlight * (111 - 134));
      const b = Math.round(124 + highlight * (82 - 124));
      const color = `rgba(${r}, ${g}, ${b}, ${node.alpha})`;

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.45;

      switch (node.shape) {
        case 'square':
          ctx.strokeRect(-4, -4, 8, 8);
          break;
        case 'triangle':
          ctx.beginPath();
          ctx.moveTo(0, -4.5);
          ctx.lineTo(4.5, 4);
          ctx.lineTo(-4.5, 4);
          ctx.closePath();
          ctx.stroke();
          break;
        case 'cross':
          ctx.beginPath();
          ctx.moveTo(-3.8, -3.8);
          ctx.lineTo(3.8, 3.8);
          ctx.moveTo(3.8, -3.8);
          ctx.lineTo(-3.8, 3.8);
          ctx.stroke();
          break;
        case 'dot':
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();
          break;
      }

      ctx.restore();
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const mouse = mouseRef.current;
      const radius = 165;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetX = n.baseX;
        let targetY = n.baseY;
        let targetScale = 1;
        let targetAlpha = 0.28;
        let targetRot = n.baseRotation;
        let highlight = 0;

        if (mouse.active) {
          const dx = n.baseX - mouse.x;
          const dy = n.baseY - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.001) {
            const force = 1 - dist / radius;
            const push = force * force * 30;
            targetX = n.baseX + (dx / dist) * push;
            targetY = n.baseY + (dy / dist) * push;
            targetScale = 1 + force * 0.8;
            targetAlpha = 0.28 + force * 0.65;
            targetRot = n.baseRotation + force * 1.2;
            highlight = force;
          }
        }

        n.x += (targetX - n.x) * 0.15;
        n.y += (targetY - n.y) * 0.15;
        n.scale += (targetScale - n.scale) * 0.15;
        n.alpha += (targetAlpha - n.alpha) * 0.15;
        n.rotation += (targetRot - n.rotation) * 0.15;

        drawShape(n, highlight);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
