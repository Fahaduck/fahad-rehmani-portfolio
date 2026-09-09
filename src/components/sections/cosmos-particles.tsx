"use client";

import React, { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  radius: number;
  baseAlpha: number;
  noiseOffset: number;
}

export function CosmosParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();

    // 160 cosmic star dust particles in 3D volume
    const PARTICLE_COUNT = 160;
    const MAX_Z = 1000;
    const particles: Particle3D[] = [];

    const getSpread = () => {
      const rect = canvas.getBoundingClientRect();
      return {
        width: rect.width || 1200,
        height: rect.height || 600,
      };
    };

    const spread = getSpread();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * spread.width * 1.8,
        y: (Math.random() - 0.5) * spread.height * 1.8,
        z: Math.random() * MAX_Z,
        radius: Math.random() * 1.8 + 0.6,
        baseAlpha: Math.random() * 0.5 + 0.25,
        noiseOffset: Math.random() * Math.PI * 2,
      });
    }

    // Scroll dampening physics
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let baseSpeed = 0.6; // Gentle natural drift towards camera

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Scroll speed adds to z-axis drift with dampening
      scrollVelocity += delta * 0.12;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resize);

    let time = 0;
    const fov = 350;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      time += 0.015;

      // Smooth scroll dampening friction
      scrollVelocity *= 0.92;
      const effectiveZSpeed = baseSpeed + scrollVelocity;

      particles.forEach((p) => {
        // Z-axis movement
        p.z -= effectiveZSpeed;

        // Wrap around seamlessly
        if (p.z <= 10) {
          p.z = MAX_Z;
          p.x = (Math.random() - 0.5) * width * 1.8;
          p.y = (Math.random() - 0.5) * height * 1.8;
        } else if (p.z > MAX_Z) {
          p.z = 10;
        }

        // Micro organic floating drift
        const driftX = Math.sin(time + p.noiseOffset) * 0.25;
        const driftY = Math.cos(time + p.noiseOffset * 1.2) * 0.25;

        // 3D Perspective Projection
        const scale = fov / p.z;
        const screenX = centerX + (p.x + driftX) * scale;
        const screenY = centerY + (p.y + driftY) * scale;

        // Depth fading: particles fade out as they reach the distant horizon or get too close
        const depthRatio = 1 - p.z / MAX_Z; // 0 (far) to 1 (near)
        const alpha = Math.max(0, Math.min(1, p.baseAlpha * depthRatio));
        const renderedRadius = Math.max(0.4, p.radius * scale * 0.8);

        // Only draw if within viewport bounds
        if (
          screenX >= -10 &&
          screenX <= width + 10 &&
          screenY >= -10 &&
          screenY <= height + 10
        ) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, renderedRadius, 0, Math.PI * 2);

          // Pure white / monochrome cosmic starlight (zero purple)
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
          ctx.fill();

          // Subtle glow on closer/larger particles
          if (depthRatio > 0.7 && renderedRadius > 1.2) {
            ctx.beginPath();
            ctx.arc(screenX, screenY, renderedRadius * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.15})`;
            ctx.fill();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
      {/* Vignette mask to blend edges into pure black (#000000) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#000000_90%)]" />
    </div>
  );
}
