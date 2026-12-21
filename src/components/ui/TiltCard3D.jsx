import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// shadcn-style interactive 3D perspective wrapper with subtle specular light sheen.
// Mouse-only tilt keeps touch scrolling silky smooth on mobile.
export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  perspective = 1100,
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hovering = useMotionValue(0);

  const springCfg = { stiffness: 220, damping: 24, mass: 0.6 };
  const spx = useSpring(px, springCfg);
  const spy = useSpring(py, springCfg);
  const sHover = useSpring(hovering, { stiffness: 240, damping: 28 });

  const rotateX = useTransform(spy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(spx, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(spx, [0, 1], ['0%', '100%']);
  const glareY = useTransform(spy, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(255,255,255,0.28), transparent 65%)`;

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    hovering.set(1);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hovering.set(0);
  };

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            style={{ background: glareBg, opacity: sHover }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  );
}
