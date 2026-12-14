import { useEffect, useRef } from "react";

// Pixel-art Claude Code mascot that runs after the mouse cursor.
const SIZE = 44; // rendered width in px
const LAG = 0.09; // 0..1, lower = more trailing
const OFFSET = { x: 18, y: 22 }; // sit below-right of the pointer, not on it

export default function ClaudeCursor() {
  const wrapRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    // Skip on touch-only devices and for users who prefer reduced motion.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const wrap = wrapRef.current;
    const body = bodyRef.current;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty, raf, facing = 1, seen = false;

    const onMove = (e) => {
      tx = e.clientX + OFFSET.x;
      ty = e.clientY + OFFSET.y;
      if (!seen) { x = tx; y = ty; seen = true; wrap.style.opacity = "1"; }
    };
    const onLeave = () => { wrap.style.opacity = "0"; };
    const onEnter = () => { if (seen) wrap.style.opacity = "1"; };

    const loop = () => {
      const dx = tx - x, dy = ty - y;
      x += dx * LAG;
      y += dy * LAG;

      const speed = Math.hypot(dx, dy);
      if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;
      body.dataset.running = speed > 3 ? "true" : "false";

      wrap.style.transform =
        `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0) scaleX(${facing})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <div ref={wrapRef} className="cc-cursor" aria-hidden="true">
        <svg
          ref={bodyRef}
          className="cc-body"
          data-running="false"
          width={SIZE}
          viewBox="0 0 22 17"
          shapeRendering="crispEdges"
        >
          {/* white sticker outline */}
          <g fill="#fff">
            <rect x="2" y="-1" width="18" height="14" />
            <rect x="0" y="3" width="22" height="6" />
          </g>
          {/* arms + body */}
          <g fill="#FF7A45">
            <rect x="3" y="0" width="16" height="12" />
            <rect x="1" y="4" width="2" height="4" />
            <rect x="19" y="4" width="2" height="4" />
          </g>
          {/* legs: two groups so they alternate when running */}
          <g className="cc-legs-a" fill="#FF7A45">
            <rect x="3" y="12" width="2" height="4" />
            <rect x="13" y="12" width="2" height="4" />
          </g>
          <g className="cc-legs-b" fill="#FF7A45">
            <rect x="7" y="12" width="2" height="4" />
            <rect x="17" y="12" width="2" height="4" />
          </g>
          {/* > < eyes */}
          <g fill="none" stroke="#111" strokeWidth="1.1" strokeLinecap="square">
            <polyline points="6,4 8,5 6,6" />
            <polyline points="16,4 14,5 16,6" />
          </g>
        </svg>
      </div>
    </>
  );
}

const css = `
.cc-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
  will-change: transform;
  filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25));
}
.cc-body { display: block; overflow: visible; }
.cc-body[data-running="true"] { animation: cc-bob 0.24s steps(2) infinite; }
.cc-body[data-running="true"] .cc-legs-a { animation: cc-step 0.24s steps(1) infinite; }
.cc-body[data-running="true"] .cc-legs-b { animation: cc-step 0.24s steps(1) infinite reverse; }
@keyframes cc-step {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-2px); }
}
@keyframes cc-bob {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-1px); }
}
`;
