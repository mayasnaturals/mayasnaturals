"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./Snowfall.module.css";

// # Keep the festive layer on public pages, including navigation between them.
// # Operational screens retain their existing, distraction-free appearance.
export default function Snowfall() {
  const canvasRef = useRef(null);
  const pathname = usePathname();
  const isPrivatePage =
    pathname?.startsWith("/partner-portal") ||
    pathname?.startsWith("/admin-s3cr3t-p4n3l-8891");

  useEffect(() => {
    if (isPrivatePage) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let flakes = [];
    let frameId = 0;
    let lastFrame = 0;
    let elapsed = 0;

    // # Depth comes from different sizes, speeds and sideways drift. A faint
    // # blue edge keeps white snow visible against the site's cream sections.
    const paint = (delta) => {
      elapsed += delta;
      context.clearRect(0, 0, width, height);

      flakes.forEach((flake) => {
        flake.y += flake.speed * delta;
        flake.x += Math.sin(elapsed * 0.65 + flake.phase) * 12 * delta;
        if (flake.y > height + 12) {
          flake.y = -12;
          flake.x = Math.random() * width;
        }
        if (flake.x < -12) flake.x = width + 12;
        if (flake.x > width + 12) flake.x = -12;

        context.globalAlpha = flake.opacity;
        context.fillStyle = "#ffffff";
        context.strokeStyle = "rgba(139, 170, 183, 0.55)";
        context.lineWidth = 0.65;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
        context.stroke();

        // # Occasional six-point flakes break up the soft dots without making
        // # the whole viewport look like a repeated snowflake icon pattern.
        if (flake.crystal) {
          context.strokeStyle = "#ffffff";
          context.lineWidth = 1.1;
          context.beginPath();
          for (let arm = 0; arm < 3; arm += 1) {
            const angle = (arm * Math.PI) / 3;
            const x = Math.cos(angle) * flake.radius * 2;
            const y = Math.sin(angle) * flake.radius * 2;
            context.moveTo(flake.x - x, flake.y - y);
            context.lineTo(flake.x + x, flake.y + y);
          }
          context.stroke();
        }
      });
      context.globalAlpha = 1;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // # Cap pixel density and particle count to keep mobile rendering light.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = motionPreference.matches
        ? 18
        : Math.min(130, Math.max(36, Math.round((width * height) / 12500)));
      flakes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.4 + Math.random() * 2.7,
        speed: 25 + Math.random() * 43,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.5 + Math.random() * 0.45,
        crystal: index % 11 === 0,
      }));
      paint(0);
    };

    // # Thirty frames per second is enough for soft snow. Clamp elapsed time
    // # after a hidden tab so returning visitors never see particles jump.
    const animate = (time) => {
      if (time - lastFrame >= 1000 / 30) {
        paint(lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0);
        lastFrame = time;
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const restart = () => {
      window.cancelAnimationFrame(frameId);
      lastFrame = 0;
      if (!document.hidden && !motionPreference.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    };
    const updatePreference = () => {
      resize();
      restart();
    };

    resize();
    restart();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", restart);
    motionPreference.addEventListener("change", updatePreference);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", restart);
      motionPreference.removeEventListener("change", updatePreference);
    };
  }, [isPrivatePage]);

  if (isPrivatePage) return null;

  return (
    <canvas ref={canvasRef} className={styles.snowfall} aria-hidden="true" />
  );
}
