import {motion, useMotionValue, useReducedMotion, useSpring, useTransform} from 'motion/react';
import {useEffect} from 'react';

/**
 * Interactive blurred volumetric 3D background shapes on a pure black canvas.
 * Combines subtle pointer-driven parallax (fine pointers only) with slow floating
 * loops using strictly GPU-composited properties (`transform`, `opacity`) and
 * full `prefers-reduced-motion` support.
 */
export function AmbientShapes() {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {stiffness: 42, damping: 24, mass: 1.15});
  const smoothY = useSpring(pointerY, {stiffness: 42, damping: 24, mass: 1.15});

  // Distinct parallax depth multipliers for foreground, midground, and deep background shapes
  const nearX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const nearY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const midX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const farX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const farY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const supportsFinePointer = window.matchMedia?.('(pointer: fine)').matches ?? false;
    if (!supportsFinePointer) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      pointerX.set(event.clientX / width - 0.5);
      pointerY.set(event.clientY / height - 0.5);
    };

    const handlePointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    document.addEventListener('mouseleave', handlePointerLeave, {passive: true});

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion, pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-black select-none"
    >
      {/* Layer 1 (Deep): Upper-left sculpted platinum-graphite 3D sphere */}
      <motion.div
        style={prefersReducedMotion ? undefined : {x: farX, y: farY}}
        className="absolute -top-[18%] -left-[12%] h-[62vw] w-[62vw] max-h-[780px] max-w-[780px] min-h-[280px] min-w-[280px] will-change-transform"
      >
        <motion.div
          className="ambient-shape h-full w-full rounded-full blur-[68px] sm:blur-[104px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle at 68% 32%, rgba(255, 255, 255, 0.24) 0%, rgba(186, 196, 212, 0.14) 28%, rgba(63, 72, 88, 0.12) 56%, rgba(0, 0, 0, 0) 78%)',
          }}
          initial={{opacity: 0.72, x: 0, y: 0, scale: 1}}
          animate={
            prefersReducedMotion
              ? {opacity: 0.78}
              : {
                  x: [0, 44, -14, 0],
                  y: [0, 30, 52, 0],
                  scale: [1, 1.07, 0.96, 1],
                  rotate: [0, 12, -8, 0],
                  opacity: [0.72, 0.88, 0.68, 0.72],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Layer 2 (Mid): Lower-right sweeping volumetric 3D ellipsoid */}
      <motion.div
        style={prefersReducedMotion ? undefined : {x: midX, y: midY}}
        className="absolute -right-[14%] -bottom-[18%] h-[56vw] w-[68vw] max-h-[700px] max-w-[860px] min-h-[260px] min-w-[300px] will-change-transform"
      >
        <motion.div
          className="ambient-shape h-full w-full rounded-[46%_54%_58%_42%/44%_50%_50%_56%] blur-[76px] sm:blur-[118px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 32% 38%, rgba(244, 244, 248, 0.2) 0%, rgba(148, 163, 184, 0.12) 34%, rgba(30, 41, 59, 0.16) 62%, rgba(0, 0, 0, 0) 80%)',
          }}
          initial={{opacity: 0.68, x: 0, y: 0, scale: 1}}
          animate={
            prefersReducedMotion
              ? {opacity: 0.75}
              : {
                  x: [0, -50, 18, 0],
                  y: [0, -34, -12, 0],
                  scale: [1, 0.94, 1.06, 1],
                  rotate: [0, -14, 8, 0],
                  opacity: [0.68, 0.84, 0.65, 0.68],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Layer 3 (Near): Center-upper floating obsidian-pearl depth form */}
      <motion.div
        style={prefersReducedMotion ? undefined : {x: nearX, y: nearY}}
        className="absolute top-[20%] left-[48%] h-[38vw] w-[38vw] max-h-[500px] max-w-[500px] min-h-[200px] min-w-[200px] -translate-x-1/2 will-change-transform"
      >
        <motion.div
          className="ambient-shape h-full w-full rounded-full blur-[64px] sm:blur-[96px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle at 38% 35%, rgba(255, 255, 255, 0.14) 0%, rgba(161, 161, 170, 0.09) 40%, rgba(24, 24, 27, 0.05) 68%, rgba(0, 0, 0, 0) 82%)',
          }}
          initial={{opacity: 0.58, scale: 0.96}}
          animate={
            prefersReducedMotion
              ? {opacity: 0.6}
              : {
                  x: [-20, 32, -10, -20],
                  y: [16, -24, 10, 16],
                  scale: [0.96, 1.09, 1.0, 0.96],
                  opacity: [0.54, 0.74, 0.56, 0.54],
                }
          }
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Subtle architectural vignette preserving pure black perimeter & crisp white text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(0, 0, 0, 0.06) 0%, rgba(0, 0, 0, 0.56) 72%, rgba(0, 0, 0, 0.9) 100%)',
        }}
      />
    </div>
  );
}
