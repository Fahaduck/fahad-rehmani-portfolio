"use client";

import React, { useEffect, useRef } from "react";

interface TagItem {
  text: string;
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  isKey?: boolean;
}

export function TypographySphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    // Device Pixel Ratio scaling for retina crispness
    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    updateSize();

    // The core tags explicitly requested + architectural/design tokens from reference video
    const tagsList: { text: string; isKey?: boolean }[] = [
      // Primary required tags
      { text: "Architecture", isKey: true },
      { text: "Next.js 15", isKey: true },
      { text: "TypeScript", isKey: true },
      { text: "Scalability", isKey: true },
      { text: "Full-Stack", isKey: true },
      { text: "Velocity", isKey: true },
      { text: "API Design", isKey: true },
      { text: "PostgreSQL", isKey: true },
      { text: "Cloud Edge", isKey: true },
      { text: "Fractional CTO", isKey: true },
      { text: "High Concurrency", isKey: true },
      { text: "Distributed Systems", isKey: true },
      // Design tokens & engineering architecture (1:1 with video style)
      { text: "--color-surface-default" },
      { text: "--color-border-subtle" },
      { text: "--container-max-width" },
      { text: "--radius-full" },
      { text: "--duration-fast" },
      { text: "--space-lg" },
      { text: "--space-md" },
      { text: "--font-heading-lg" },
      { text: "--line-height-tight" },
      { text: "--color-background-canvas" },
      { text: "--shadow-md" },
      { text: "--breakpoint-lg" },
      { text: "Clean Architecture" },
      { text: "Zero Tech Debt" },
      { text: "Server Components" },
      { text: "Edge Middleware" },
      { text: "Micro-frontends" },
      { text: "Tailwind CSS" },
      { text: "Docker" },
      { text: "Redis" },
      { text: "Turborepo" },
      { text: "Core Web Vitals" },
      { text: "Prisma ORM" },
      { text: "GraphQL API" },
      { text: "High Availability" },
      { text: "CI/CD Pipeline" },
      { text: "Security Hardening" },
      { text: "Event-Driven" },
      { text: "gRPC Streaming" },
      { text: "Kafka Streams" },
      { text: "Kubernetes" },
      { text: "Database Sharding" },
      { text: "Sub-Second TTFB" },
    ];

    const rect = canvas.getBoundingClientRect();
    const radius = Math.min(rect.width, rect.height) * 0.48;

    // Fibonacci sphere distribution for uniform spherical dispersion
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle in radians
    const items: TagItem[] = tagsList.map((tag, i) => {
      const y = 1 - (i / (tagsList.length - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      return {
        text: tag.text,
        isKey: tag.isKey,
        x: x * radius,
        y: y * radius,
        z: z * radius,
        baseX: x * radius,
        baseY: y * radius,
        baseZ: z * radius,
      };
    });

    // Physics & Interaction state
    let angleX = 0.1;
    let angleY = 0;
    let velX = 0.0003;
    let velY = 0.0025; // Gentle ambient orbital drift

    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseDeltaX = 0;
    let mouseDeltaY = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      mouseDeltaX = 0;
      mouseDeltaY = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const cRect = canvas.getBoundingClientRect();
      const relX = (e.clientX - cRect.left) / cRect.width - 0.5;
      const relY = (e.clientY - cRect.top) / cRect.height - 0.5;

      // Mouse-follow tilt target
      targetTiltY = relX * 0.001;
      targetTiltX = -relY * 0.001;

      if (isDragging) {
        mouseDeltaX = e.clientX - lastMouseX;
        mouseDeltaY = e.clientY - lastMouseY;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        // Direct angular rotation on drag
        angleY += mouseDeltaX * 0.005;
        angleX -= mouseDeltaY * 0.005;

        // Store momentum
        velY = mouseDeltaX * 0.004;
        velX = -mouseDeltaY * 0.004;
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Safe ignore
      }
    };

    const handleResize = () => {
      updateSize();
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("resize", handleResize);

    const fov = 480;

    const render = () => {
      const cRect = canvas.getBoundingClientRect();
      const currentWidth = cRect.width;
      const currentHeight = cRect.height;
      const centerX = currentWidth / 2;
      const centerY = currentHeight / 2;

      ctx.clearRect(0, 0, currentWidth, currentHeight);

      if (!isDragging) {
        // Friction dampening towards ambient orbital rotation
        velX *= 0.96;
        velY *= 0.96;

        // Preserve minimum ambient rotation
        if (Math.abs(velY) < 0.0018) {
          velY = velY >= 0 ? 0.0018 : -0.0018;
        }

        // Apply mouse-follow tilt smoothly
        currentTiltX += (targetTiltX - currentTiltX) * 0.05;
        currentTiltY += (targetTiltY - currentTiltY) * 0.05;

        angleX += velX + currentTiltX;
        angleY += velY + currentTiltY;
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Project & transform all tags
      const projectedTags = items.map((tag) => {
        // Rotate around Y
        const x1 = tag.baseX * cosY + tag.baseZ * sinY;
        const z1 = -tag.baseX * sinY + tag.baseZ * cosY;

        // Rotate around X
        const y2 = tag.baseY * cosX - z1 * sinX;
        const z2 = tag.baseY * sinX + z1 * cosX;

        const scale = fov / (fov + z2 + radius);
        const screenX = centerX + x1 * scale;
        const screenY = centerY + y2 * scale;

        // Depth ratio: 0 (furthest back) to 1 (closest front)
        const depthRatio = Math.max(0, Math.min(1, (z2 + radius) / (2 * radius)));

        return {
          text: tag.text,
          isKey: tag.isKey,
          screenX,
          screenY,
          z: z2,
          scale,
          depthRatio,
        };
      });

      // Painter's algorithm: sort by depth (draw back tags first, front tags last)
      projectedTags.sort((a, b) => a.z - b.z);

      // Render tags with exact depth-fading
      // Foreground: Pure White (#FFFFFF), large, bold
      // Background: Fading into deep black (#000000), small, low opacity
      projectedTags.forEach((tag) => {
        const { text, isKey, screenX, screenY, scale, depthRatio } = tag;

        // Depth fading curve: exponential falloff for deep atmospheric black
        // depthRatio > 0.5 is foreground; < 0.5 is background
        const alpha = Math.pow(depthRatio, 1.6);
        const effectiveAlpha = Math.max(0.04, Math.min(1, alpha));

        // Size scaling with perspective - enlarged for majestic planetary presence
        const baseFontSize = isKey ? 17 : 13;
        const fontSize = Math.max(8, baseFontSize * scale * (0.85 + depthRatio * 0.45));

        ctx.font = isKey
          ? `700 ${fontSize}px 'Syne', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`
          : `400 ${fontSize}px 'JetBrains Mono', monospace`;

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (depthRatio > 0.65) {
          // Pure white foreground text with high brightness
          ctx.fillStyle = `rgba(255, 255, 255, ${effectiveAlpha})`;
        } else if (depthRatio > 0.35) {
          // Mid-depth muted white/zinc
          const val = Math.floor(140 + depthRatio * 115);
          ctx.fillStyle = `rgba(${val}, ${val}, ${val}, ${effectiveAlpha * 0.9})`;
        } else {
          // Distant background text fading directly into pure black
          const val = Math.floor(depthRatio * 100);
          ctx.fillStyle = `rgba(${val}, ${val}, ${val}, ${effectiveAlpha * 0.6})`;
        }

        ctx.fillText(text, screenX, screenY);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[520px] sm:min-h-[620px] lg:min-h-[760px] xl:min-h-[840px] flex items-center justify-center select-none touch-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full max-w-[800px] max-h-[800px] xl:max-w-[860px] xl:max-h-[860px] cursor-grab active:cursor-grabbing"
      />
      {/* Subtle depth vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.015)_0%,_transparent_65%)] pointer-events-none" />
    </div>
  );
}
