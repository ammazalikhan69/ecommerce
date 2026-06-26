import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AnimatedBackgroundProps {
  variant?: "hero" | "section" | "dark";
  className?: string;
}

export default function AnimatedBackground({
  variant = "hero",
  className = "",
}: AnimatedBackgroundProps) {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (rafRef.current) return; // RAF throttle
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        if (blob1Ref.current) {
          gsap.to(blob1Ref.current, { x: nx * 50, y: ny * 35, duration: 2.5, ease: "power2.out", overwrite: "auto" });
        }
        if (blob2Ref.current) {
          gsap.to(blob2Ref.current, { x: nx * -35, y: ny * -25, duration: 3, ease: "power2.out", overwrite: "auto" });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (variant === "dark") {
    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`}>
        <div
          ref={blob1Ref}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(3,68,169,0.8) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          ref={blob2Ref}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(249,196,53,0.6) 0%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div
        ref={blob1Ref}
        className="absolute top-1/4 left-[10%] w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(3,68,169,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        ref={blob2Ref}
        className="absolute bottom-1/4 right-[10%] w-[400px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(249,196,53,0.1) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      {variant === "hero" && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
      )}
    </div>
  );
}
