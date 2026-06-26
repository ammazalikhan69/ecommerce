import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    // gsap.quickTo creates a reusable setter — no new tween on every frame
    const moveCursorX = gsap.quickTo(cursor, "x", { duration: 0.55, ease: "power3.out" });
    const moveCursorY = gsap.quickTo(cursor, "y", { duration: 0.55, ease: "power3.out" });
    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "none" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "none" });

    const onMouseMove = (e: MouseEvent) => {
      moveCursorX(e.clientX);
      moveCursorY(e.clientY);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
    };

    const onMouseEnter = () => gsap.to([cursor, dot], { opacity: 1, duration: 0.3 });
    const onMouseLeave = () => gsap.to([cursor, dot], { opacity: 0, duration: 0.3 });
    const onMouseDown = () => gsap.to(cursor, { scale: 0.8, duration: 0.15 });
    const onMouseUp = () => gsap.to(cursor, { scale: 1, duration: 0.15 });

    // Use event delegation instead of attaching to every element
    const onDocMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [role='button']")) {
        gsap.to(cursor, { scale: 1.5, duration: 0.25 });
      }
    };
    const onDocMouseOut = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [role='button']")) {
        gsap.to(cursor, { scale: 1, duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseover", onDocMouseOver, { passive: true });
    document.addEventListener("mouseout", onDocMouseOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onDocMouseOver);
      document.removeEventListener("mouseout", onDocMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-black/15 pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
    </>
  );
}
