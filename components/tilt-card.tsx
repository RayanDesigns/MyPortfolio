"use client";

import {
  useRef,
  useState,
  useCallback,
  type ReactNode,
  type MouseEvent,
} from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltMax?: number;
  glare?: boolean;
  scale?: number;
}

const springConfig = { stiffness: 260, damping: 24, mass: 0.8 };

export function TiltCard({
  children,
  className = "",
  tiltMax = 12,
  glare = true,
  scale = 1.02,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [glareStyle, setGlareStyle] = useState({ x: 50, y: 50 });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      rotateX.set((ny - 0.5) * -tiltMax);
      rotateY.set((nx - 0.5) * tiltMax);

      if (glare) {
        setGlareStyle({ x: nx * 100, y: ny * 100 });
      }
    },
    [tiltMax, glare, rotateX, rotateY],
  );

  const handleEnter = useCallback(() => setHovering(true), []);

  const handleLeave = useCallback(() => {
    setHovering(false);
    rotateX.set(0);
    rotateY.set(0);
    setGlareStyle({ x: 50, y: 50 });
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      animate={{ scale: hovering ? scale : 1 }}
      transition={{ duration: 0.2 }}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 800,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}

      {glare && (
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glareStyle.x}% ${glareStyle.y}%, rgba(255,255,255,0.07) 0%, transparent 55%)`,
            opacity: hovering ? 1 : 0,
          }}
        />
      )}
    </motion.div>
  );
}
