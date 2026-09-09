"use client";

import React, { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function Contact3DModel() {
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

    // Generate vertices for a 3D Geodesic Icosahedron / Polytope Lattice
    const t = (1.0 + Math.sqrt(5.0)) / 2.0; // Golden ratio
    const baseVertices: Point3D[] = [
      { x: -1, y: t, z: 0 },
      { x: 1, y: t, z: 0 },
      { x: -1, y: -t, z: 0 },
      { x: 1, y: -t, z: 0 },
      { x: 0, y: -1, z: t },
      { x: 0, y: 1, z: t },
      { x: 0, y: -1, z: -t },
      { x: 0, y: 1, z: -t },
      { x: t, y: 0, z: -1 },
      { x: t, y: 0, z: 1 },
      { x: -t, y: 0, z: -1 },
      { x: -t, y: 0, z: 1 },
    ];

    // Normalize vertices to unit sphere
    const vertices: Point3D[] = baseVertices.map((v) => {
      const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
      return { x: v.x / len, y: v.y / len, z: v.z / len };
    });

    // Generate connecting edges between nearby vertices
    const edges: [number, number][] = [];
    const threshold = 1.15; // Connecting threshold on unit sphere
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const dx = vertices[i].x - vertices[j].x;
        const dy = vertices[i].y - vertices[j].y;
        const dz = vertices[i].z - vertices[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < threshold) {
          edges.push([i, j]);
        }
      }
    }

    // Secondary orbital ring particles around the polytope
    const RING_COUNT = 36;
    const ringVertices: Point3D[] = [];
    for (let i = 0; i < RING_COUNT; i++) {
      const angle = (i / RING_COUNT) * Math.PI * 2;
      const r = 1.6;
      ringVertices.push({
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * 0.35,
        z: Math.sin(angle) * r,
      });
    }

    // Physics & Interaction State
    let angleX = 0.2;
    let angleY = 0;
    let angleZ = 0.1;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    let scrollRotation = 0;
    let lastScrollY = window.scrollY;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = x * 0.003;
      targetTiltX = -y * 0.003;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollRotation += delta * 0.002;
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Smooth interpolation for cursor tilt
      currentTiltX += (targetTiltX - currentTiltX) * 0.04;
      currentTiltY += (targetTiltY - currentTiltY) * 0.04;

      // Continuous ambient rotation + cursor tracking + scroll drift
      angleY += 0.004 + currentTiltY + scrollRotation * 0.02;
      angleX += 0.002 + currentTiltX;
      angleZ += 0.001;
      scrollRotation *= 0.94; // Decay scroll impulse

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      // Scale model based on screen dimensions
      const modelScale = Math.min(width, height) * 0.32;
      const fov = 450;

      // Project 3D point to 2D screen coordinate
      const project = (p: Point3D) => {
        // Rotate around Y
        let x1 = p.x * cosY + p.z * sinY;
        let y1 = p.y;
        let z1 = -p.x * sinY + p.z * cosY;

        // Rotate around X
        let x2 = x1;
        let y2 = y1 * cosX - z1 * sinX;
        let z2 = y1 * sinX + z1 * cosX;

        // Rotate around Z
        let x3 = x2 * cosZ - y2 * sinZ;
        let y3 = x2 * sinZ + y2 * cosZ;
        let z3 = z2;

        const scale = fov / (fov + z3 * modelScale + 600);
        return {
          x: centerX + x3 * modelScale * scale,
          y: centerY + y3 * modelScale * scale,
          z: z3,
          scale,
        };
      };

      const projectedVertices = vertices.map(project);
      const projectedRing = ringVertices.map(project);

      // 1. Draw connecting wireframe edges with depth shading
      edges.forEach(([i, j]) => {
        const p1 = projectedVertices[i];
        const p2 = projectedVertices[j];
        const avgZ = (p1.z + p2.z) / 2;

        // Depth falloff: closer edges are brighter white, distant edges fade into black
        const alpha = Math.max(0.04, Math.min(0.45, (avgZ + 1.2) / 2.4 * 0.45));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = Math.max(0.8, (avgZ + 1.2) * 0.8);
        ctx.stroke();
      });

      // 2. Draw vertices as glowing nodes
      projectedVertices.forEach((p) => {
        const alpha = Math.max(0.1, Math.min(0.85, (p.z + 1.2) / 2.4));
        const radius = Math.max(1.5, (p.z + 1.2) * 2.2);

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        // Subtle glow halo for foreground nodes
        if (p.z > 0.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.15})`;
          ctx.fill();
        }
      });

      // 3. Draw orbital ring particles
      projectedRing.forEach((p) => {
        const alpha = Math.max(0.03, Math.min(0.4, (p.z + 1.5) / 3.0 * 0.4));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      <canvas ref={canvasRef} className="w-full h-full" />
      {/* Vignette mask blending into pitch black #000000 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_#000000_80%)]" />
    </div>
  );
}
