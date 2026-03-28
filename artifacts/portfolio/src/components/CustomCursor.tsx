import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useAnimationFrame, AnimatePresence } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

const BLOB_SHAPES = [
  "60% 40% 30% 70% / 60% 30% 70% 40%",
  "40% 60% 70% 30% / 40% 70% 30% 60%",
  "50% 50% 30% 70% / 30% 60% 40% 70%",
  "70% 30% 50% 50% / 50% 40% 60% 50%",
  "30% 70% 60% 40% / 70% 50% 30% 60%",
];

export function CustomCursor() {
  const { label } = useCursor();
  const hasLabel = label.length > 0;

  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [blobIndex, setBlobIndex] = useState(0);
  const blobTimer = useRef(0);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const liquidX = useSpring(mouseX, { stiffness: 65, damping: 16, mass: 0.7 });
  const liquidY = useSpring(mouseY, { stiffness: 65, damping: 16, mass: 0.7 });

  useAnimationFrame((_t, delta) => {
    if (hasLabel) return; // freeze morph when showing label
    blobTimer.current += delta;
    if (blobTimer.current > 420) {
      setBlobIndex((i) => (i + 1) % BLOB_SHAPES.length);
      blobTimer.current = 0;
    }
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const checkHover = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const isInteractive =
        el.closest("a, button, [data-cursor]") !== null ||
        getComputedStyle(el).cursor === "pointer";
      setHovered(isInteractive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", checkHover);
    window.addEventListener("mouseleave", () => setVisible(false));
    window.addEventListener("mouseenter", () => setVisible(true));

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", checkHover);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <>
      {/* Main blob */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center overflow-hidden"
        style={{
          x: liquidX,
          y: liquidY,
          translateX: "-50%",
          translateY: "-50%",
          // When showing a label: white pill, no blend mode
          // Default: red blob with difference blend
          backgroundColor: hasLabel ? "#ffffff" : "#ff4c29",
          mixBlendMode: hasLabel ? "normal" : "difference",
          borderRadius: hasLabel ? "999px" : BLOB_SHAPES[blobIndex],
        }}
        animate={{
          width: hasLabel ? 110 : hovered ? 58 : 34,
          height: hasLabel ? 40 : hovered ? 58 : 34,
          opacity: visible ? 1 : 0,
          scale: hasLabel ? 1 : hovered ? 1.15 : 1,
          borderRadius: hasLabel ? "999px" : BLOB_SHAPES[blobIndex],
        }}
        transition={{
          width: { duration: 0.35, ease: [0.25, 0, 0, 1] },
          height: { duration: 0.35, ease: [0.25, 0, 0, 1] },
          opacity: { duration: 0.2 },
          scale: { duration: 0.3 },
          borderRadius: { duration: hasLabel ? 0.3 : 0.42, ease: "easeInOut" },
        }}
      >
        {/* Label text — only visible in label mode */}
        <AnimatePresence>
          {hasLabel && (
            <motion.span
              key="label"
              className="text-black text-[9px] uppercase tracking-[0.15em] font-semibold whitespace-nowrap select-none"
              style={{ fontFamily: "'DM Mono', monospace" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Sharp dot — hidden when label is active */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "#ff4c29",
          mixBlendMode: "difference",
          width: 6,
          height: 6,
        }}
        animate={{ opacity: visible && !hasLabel ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
