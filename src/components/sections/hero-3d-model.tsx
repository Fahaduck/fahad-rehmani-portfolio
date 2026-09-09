"use client";

import React, { useEffect, useRef, useState } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function Hero3DModel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [telemetry, setTelemetry] = useState({ rotX: "+0.14", rotY: "+0.28" });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;

    const updateSize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    updateSize();

    // Polyhedral Vertex Geometry (Rhombicuboctahedron dual / architectural lattice)
    const basePolyhedronVertices: Point3D[] = [];
    const phi = (1 + Math.sqrt(5)) / 2; // Golden ratio

    // 12 Icosahedral vertices
    const icosahedron = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];

    icosahedron.forEach(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      basePolyhedronVertices.push({
        x: (x / len),
        y: (y / len),
        z: (z / len),
      });
    });

    // 8 Cube vertices inside
    const innerCubeVertices: Point3D[] = [];
    const cScale = 0.55;
    for (let x of [-cScale, cScale]) {
      for (let y of [-cScale, cScale]) {
        for (let z of [-cScale, cScale]) {
          innerCubeVertices.push({ x, y, z });
        }
      }
    }

    // Cube edges: pair indices
    const cubeEdges: [number, number][] = [
      [0, 1], [1, 3], [3, 2], [2, 0], // front
      [4, 5], [5, 7], [7, 6], [6, 4], // back
      [0, 4], [1, 5], [2, 6], [3, 7], // cross
    ];

    // Orbiting data nodes
    const dataNodesCount = 36;
    const dataNodes: { theta: number; phi: number; r: number; speed: number }[] = [];
    for (let i = 0; i < dataNodesCount; i++) {
      dataNodes.push({
        theta: Math.random() * Math.PI * 2,
        phi: (Math.random() - 0.5) * Math.PI * 0.8,
        r: 0.95 + Math.random() * 0.45,
        speed: (Math.random() * 0.008 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    // Physics & Rotation state
    let rotX = 0.25;
    let rotY = 0.45;
    let rotZ = 0.0;
    let velX = 0.001;
    let velY = 0.0035;

    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let mouseTiltX = 0;
    let mouseTiltY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      mouseTiltX = -ny * 0.0008;
      mouseTiltY = nx * 0.0008;

      if (isDragging) {
        const deltaX = e.clientX - lastPointerX;
        const deltaY = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        rotY += deltaX * 0.006;
        rotX -= deltaY * 0.006;
        velY = deltaX * 0.004;
        velX = -deltaY * 0.004;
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

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    let telemetryThrottle = 0;

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!isDragging) {
        velX *= 0.97;
        velY *= 0.97;
        if (Math.abs(velY) < 0.002) velY = velY >= 0 ? 0.002 : -0.002;
        rotX += velX + mouseTiltX;
        rotY += velY + mouseTiltY;
        rotZ += 0.0006;
      }

      // Update telemetry display every 8 frames
      telemetryThrottle++;
      if (telemetryThrottle % 10 === 0) {
        setTelemetry({
          rotX: (rotX % (Math.PI * 2)).toFixed(2),
          rotY: (rotY % (Math.PI * 2)).toFixed(2),
        });
      }

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) * 0.38;
      const fov = 420;

      // Rotation matrix helpers
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const cz = Math.cos(rotZ);
      const sz = Math.sin(rotZ);

      // 3D rotation transform
      const project = (p: Point3D, rScale: number = 1): { x: number; y: number; z: number; scale: number } => {
        const px = p.x * baseRadius * rScale;
        const py = p.y * baseRadius * rScale;
        const pz = p.z * baseRadius * rScale;

        // Rotate Y
        const x1 = px * cy + pz * sy;
        const z1 = -px * sy + pz * cy;

        // Rotate X
        const y2 = py * cx - z1 * sx;
        const z2 = py * sx + z1 * cx;

        // Rotate Z
        const x3 = x1 * cz - y2 * sz;
        const y3 = x1 * sz + y2 * cz;

        const scale = fov / (fov + z2 + baseRadius);
        return {
          x: centerX + x3 * scale,
          y: centerY + y3 * scale,
          z: z2,
          scale,
        };
      };

      // 1. Draw Architectural Coordinate Grid Background
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;

      // Subtle reticle crosshairs at center
      ctx.beginPath();
      ctx.moveTo(centerX - 16, centerY);
      ctx.lineTo(centerX + 16, centerY);
      ctx.moveTo(centerX, centerY - 16);
      ctx.lineTo(centerX, centerY + 16);
      ctx.stroke();

      // Subtle corner tick brackets
      const bracketSize = 14;
      const pad = 16;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      
      // Top Left Bracket
      ctx.beginPath();
      ctx.moveTo(pad, pad + bracketSize);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + bracketSize, pad);
      ctx.stroke();

      // Top Right Bracket
      ctx.beginPath();
      ctx.moveTo(width - pad - bracketSize, pad);
      ctx.lineTo(width - pad, pad);
      ctx.lineTo(width - pad, pad + bracketSize);
      ctx.stroke();

      // Bottom Left Bracket
      ctx.beginPath();
      ctx.moveTo(pad, height - pad - bracketSize);
      ctx.lineTo(pad, height - pad);
      ctx.lineTo(pad + bracketSize, height - pad);
      ctx.stroke();

      // Bottom Right Bracket
      ctx.beginPath();
      ctx.moveTo(width - pad - bracketSize, height - pad);
      ctx.lineTo(width - pad, height - pad);
      ctx.lineTo(width - pad, height - pad - bracketSize);
      ctx.stroke();

      ctx.restore();

      // 2. Draw 3 Concentric Gyroscope Rings in 3D
      const rings = [
        { radiusScale: 1.18, segments: 72, tiltY: 0, tiltX: 0, alpha: 0.25, dashes: [4, 4] },
        { radiusScale: 1.0, segments: 64, tiltY: 0.5, tiltX: 0.8, alpha: 0.35, dashes: [] },
        { radiusScale: 0.82, segments: 48, tiltY: 1.2, tiltX: -0.6, alpha: 0.45, dashes: [2, 6] },
      ];

      rings.forEach((ring) => {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 255, 255, ${ring.alpha})`;
        ctx.lineWidth = 1;
        if (ring.dashes.length) ctx.setLineDash(ring.dashes);

        ctx.beginPath();
        let firstPt = true;
        for (let i = 0; i <= ring.segments; i++) {
          const theta = (i / ring.segments) * Math.PI * 2;
          const rx = Math.cos(theta);
          const ry = Math.sin(theta) * Math.cos(ring.tiltX);
          const rz = Math.sin(theta) * Math.sin(ring.tiltY);

          const proj = project({ x: rx, y: ry, z: rz }, ring.radiusScale);
          if (firstPt) {
            ctx.moveTo(proj.x, proj.y);
            firstPt = false;
          } else {
            ctx.lineTo(proj.x, proj.y);
          }
        }
        ctx.stroke();

        // Add 12 orbital degree ticks on the outer ring
        if (ring.radiusScale === 1.18) {
          ctx.setLineDash([]);
          for (let i = 0; i < 24; i++) {
            const theta = (i / 24) * Math.PI * 2;
            const rx1 = Math.cos(theta);
            const ry1 = Math.sin(theta) * Math.cos(ring.tiltX);
            const rz1 = Math.sin(theta) * Math.sin(ring.tiltY);
            const p1 = project({ x: rx1, y: ry1, z: rz1 }, 1.15);
            const p2 = project({ x: rx1, y: ry1, z: rz1 }, 1.21);

            ctx.strokeStyle = i % 6 === 0 ? "rgba(255, 255, 255, 0.6)" : "rgba(255, 255, 255, 0.2)";
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      });

      // 3. Project Inner Cube Wireframe
      const projectedCube = innerCubeVertices.map((v) => project(v, 0.65));

      // Draw Cube Edges
      ctx.save();
      cubeEdges.forEach(([i, j]) => {
        const p1 = projectedCube[i];
        const p2 = projectedCube[j];
        const avgZ = (p1.z + p2.z) / 2;
        const depthAlpha = Math.max(0.12, Math.min(0.85, (avgZ + baseRadius) / (2 * baseRadius)));

        ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * 0.85})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });
      ctx.restore();

      // 4. Project Icosahedral Outer Polyhedron Wireframe
      const projectedIcosa = basePolyhedronVertices.map((v) => project(v, 0.95));

      // Connect each vertex with its 5 closest neighbors
      ctx.save();
      for (let i = 0; i < projectedIcosa.length; i++) {
        for (let j = i + 1; j < projectedIcosa.length; j++) {
          const v1 = basePolyhedronVertices[i];
          const v2 = basePolyhedronVertices[j];
          const distSq = (v1.x - v2.x) ** 2 + (v1.y - v2.y) ** 2 + (v1.z - v2.z) ** 2;

          // Connect geodesic neighbors (distance ≈ 1.05 in unit sphere)
          if (distSq < 1.15) {
            const p1 = projectedIcosa[i];
            const p2 = projectedIcosa[j];
            const avgZ = (p1.z + p2.z) / 2;
            const depthAlpha = Math.max(0.08, Math.min(0.75, (avgZ + baseRadius) / (2 * baseRadius)));

            ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * 0.5})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw Vertex Nodes (Glowing hairline dots)
      projectedIcosa.forEach((p) => {
        const depthAlpha = Math.max(0.15, Math.min(1, (p.z + baseRadius) / (2 * baseRadius)));
        const nodeSize = Math.max(1.8, 3.2 * p.scale);

        // Core white point
        ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeSize, 0, Math.PI * 2);
        ctx.fill();

        // Subtle outer pulse on foreground nodes
        if (depthAlpha > 0.6) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, nodeSize + 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      ctx.restore();

      // 5. Draw Orbiting Particle Data Nodes
      ctx.save();
      dataNodes.forEach((node) => {
        node.theta += node.speed;
        const nx = Math.cos(node.theta) * Math.cos(node.phi);
        const ny = Math.sin(node.phi);
        const nz = Math.sin(node.theta) * Math.cos(node.phi);

        const p = project({ x: nx, y: ny, z: nz }, node.r);
        const depthAlpha = Math.max(0.05, Math.min(0.9, (p.z + baseRadius) / (2 * baseRadius)));
        const dotSize = Math.max(1, 2.2 * p.scale);

        ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotSize, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 6. Central Singularity Core Glow
      ctx.save();
      const centerProj = project({ x: 0, y: 0, z: 0 });
      const coreGrad = ctx.createRadialGradient(
        centerProj.x,
        centerProj.y,
        0,
        centerProj.x,
        centerProj.y,
        baseRadius * 0.4
      );
      coreGrad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
      coreGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.02)");
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerProj.x, centerProj.y, baseRadius * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[340px] sm:max-w-[440px] lg:max-w-[540px] xl:max-w-[620px] mx-auto select-none touch-none flex items-center justify-center"
    >
      {/* Real-time 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing block"
      />

      {/* Luxury Architectural Monospace HUD Telemetry */}
      <div className="absolute top-4 left-4 font-mono text-[10px] text-zinc-500 tracking-wider pointer-events-none uppercase">
        <span className="text-zinc-300 font-semibold">[SYS: ARCHITECTURAL_CORE]</span>
      </div>

      <div className="absolute top-4 right-4 font-mono text-[10px] text-zinc-500 tracking-wider pointer-events-none uppercase">
        <span>FPS: 60 // 0.18ms</span>
      </div>

      <div className="absolute bottom-4 left-4 font-mono text-[10px] text-zinc-500 tracking-wider pointer-events-none uppercase">
        <span>[GEOMETRY: QUANTUM_LATTICE]</span>
      </div>

      <div className="absolute bottom-4 right-4 font-mono text-[10px] text-zinc-500 tracking-wider pointer-events-none uppercase">
        <span className="text-zinc-400">
          ROT: {telemetry.rotX} / {telemetry.rotY}
        </span>
      </div>

      {/* Subtle depth vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.015)_0%,_transparent_75%)] pointer-events-none" />
    </div>
  );
}
