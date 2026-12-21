"use client";

import React, { useEffect, useRef } from "react";

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const context = ctx;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let animationFrameId = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let lastFrame = 0;
    let visible = false;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.0;
        this.vy = (Math.random() - 0.5) * 1.0;
        this.radius = Math.random() * 2.0 + 2.0;
      }

      update(frameScale: number) {
        this.x += this.vx * frameScale;
        this.y += this.vy * frameScale;

        if (this.x < 0) {
          this.x = 0;
          this.vx *= -1;
        }
        if (this.x > width) {
          this.x = width;
          this.vx *= -1;
        }
        if (this.y < 0) {
          this.y = 0;
          this.vy *= -1;
        }
        if (this.y > height) {
          this.y = height;
          this.vy *= -1;
        }
      }

      draw() {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(6, 182, 212, 0.9)";
        context.shadowBlur = 8;
        context.shadowColor = "rgba(6, 182, 212, 0.8)";
        context.fill();
        context.shadowBlur = 0;
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min(48, Math.max(12, Math.floor((width * height) / 18000)));
      for (let i = 0; i < count; i++) particles.push(new Particle());
    };

    const drawNetwork = (now: number) => {
      animationFrameId = 0;
      if (!visible || document.hidden) return;

      if (!reduceMotion && lastFrame && now - lastFrame < 1000 / 30) {
        animationFrameId = requestAnimationFrame(drawNetwork);
        return;
      }

      const frameScale = lastFrame
        ? Math.min((now - lastFrame) / (1000 / 60), 3)
        : 1;
      lastFrame = now;
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        particle.update(frameScale);
        particle.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particle.x - particles[j].x;
          const dy = particle.y - particles[j].y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared < 190 * 190) {
            const distance = Math.sqrt(distanceSquared);
            const opacity = 0.7 * (1 - distance / 190);
            context.beginPath();
            context.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
            context.lineWidth = 1.5;
            context.moveTo(particle.x, particle.y);
            context.lineTo(particles[j].x, particles[j].y);
            context.stroke();
          }
        }
      }

      if (!reduceMotion) {
        animationFrameId = requestAnimationFrame(drawNetwork);
      }
    };

    const wake = () => {
      if (animationFrameId || !visible || document.hidden) return;
      animationFrameId = requestAnimationFrame(drawNetwork);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      width = parent.offsetWidth;
      height = parent.offsetHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      initParticles();
      lastFrame = 0;

      if (reduceMotion && visible) drawNetwork(performance.now());
      else wake();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
        lastFrame = 0;
      } else {
        wake();
      }
    };

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
          lastFrame = 0;
        } else if (reduceMotion) {
          drawNetwork(performance.now());
        } else {
          wake();
        }
      },
      { rootMargin: "160px" }
    );

    intersection.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();

    return () => {
      intersection.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
