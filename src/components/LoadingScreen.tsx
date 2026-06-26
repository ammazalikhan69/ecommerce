import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = gsap.timeline();

    if (!reduceMotion && logoRef.current) {
      gsap.set(logoRef.current, { scale: 0.8, opacity: 0, y: 12 });
      tl.to(logoRef.current, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "back.out(1.5)",
      });

      if (sweepRef.current) {
        tl.fromTo(
          sweepRef.current,
          { x: "-110%", opacity: 0.9 },
          { x: "110%", opacity: 0, duration: 0.65, ease: "power2.inOut" },
          "-=0.1"
        );
      }

      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" }, "-=0.4");
        tl.to(glowRef.current, { opacity: 0, duration: 0.6, ease: "power2.in" }, "+=0.2");
      }
    }

    let current = 0;
    const totalMs = 1500;
    const stepMs = totalMs / 100;

    const interval = setInterval(() => {
      current += 1;
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { width: `${current}%`, duration: 0.04, ease: "none" });
      }
      if (counterRef.current) {
        counterRef.current.textContent = String(current).padStart(2, "0");
      }
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (!reduceMotion && overlayRef.current) {
            gsap.to(overlayRef.current, {
              clipPath: "inset(0 0 100% 0)",
              duration: 0.8,
              ease: "power4.inOut",
              onComplete,
            });
          } else {
            onComplete();
          }
        }, 150);
      }
    }, stepMs);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #020818 0%, #0a1628 50%, #0c1f3d 100%)",
        clipPath: "inset(0 0 0% 0)",
      }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Ambient glow behind logo */}
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none" style={{
        background: "radial-gradient(circle, rgba(3,68,169,0.25) 0%, transparent 70%)",
        filter: "blur(60px)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }} />

      <div ref={containerRef} className="relative z-10 flex flex-col items-center w-full px-8">

        {/* Logo container with sweep effect */}
        <div className="relative mb-10 overflow-hidden rounded-xl" style={{ display: "inline-block" }}>
          <img
            ref={logoRef}
            src="/logo.png"
            alt="Ecommerce by Ghulam Rasool"
            className="w-48 md:w-60 h-auto object-contain"
            style={{ opacity: 0 }}
            draggable={false}
          />
          {/* Light sweep */}
          <div
            ref={sweepRef}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 30%, rgba(249,196,53,0.55) 50%, transparent 70%)",
              transform: "translateX(-110%)",
            }}
          />
          {/* Glow flash */}
          <div
            ref={glowRef}
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              opacity: 0,
              boxShadow: "0 0 60px 20px rgba(3,68,169,0.4), 0 0 30px 10px rgba(249,196,53,0.2)",
            }}
          />
        </div>

        {/* Tagline */}
        <div className="text-xs font-mono tracking-[0.4em] text-primary/50 uppercase mb-8 select-none">
          Premium eCommerce Agency
        </div>

        {/* Progress bar */}
        <div className="flex flex-col items-center w-full max-w-xs">
          <div className="w-full h-px bg-white/10 rounded-full overflow-hidden mb-4">
            <div
              ref={progressBarRef}
              className="h-full rounded-full"
              style={{
                width: "0%",
                background: "linear-gradient(90deg, #0344A9, #F9C435)",
                boxShadow: "0 0 10px rgba(3,68,169,0.7)",
              }}
            />
          </div>
          <div className="flex items-end justify-between w-full">
            <span className="text-xs font-mono text-white/25 uppercase tracking-widest select-none">Loading</span>
            <div className="flex items-end gap-1">
              <span
                ref={counterRef}
                className="text-3xl font-bold font-mono leading-none select-none"
                style={{
                  background: "linear-gradient(135deg, #fff 60%, #0344A9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                00
              </span>
              <span className="text-sm font-mono text-white/25 mb-0.5 select-none">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
