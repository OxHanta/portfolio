import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useAnimationFrame } from "framer-motion";

// Blob border-radius shapes — cycle through these for the liquid morph
const BLOB_SHAPES = [
  "60% 40% 30% 70% / 60% 30% 70% 40%",
  "40% 60% 70% 30% / 40% 70% 30% 60%",
  "50% 50% 30% 70% / 30% 60% 40% 70%",
  "70% 30% 50% 50% / 50% 40% 60% 50%",
  "30% 70% 60% 40% / 70% 50% 30% 60%",
];

export function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [blobIndex, setBlobIndex] = useState(0);
  const blobTimer = useRef(0);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Very slow spring = liquid lag
  const liquidX = useSpring(mouseX, { stiffness: 28, damping: 14, mass: 1.4 });
  const liquidY = useSpring(mouseY, { stiffness: 28, damping: 14, mass: 1.4 });

  // Cycle blob shapes over time
  useAnimationFrame((_t, delta) => {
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
      {/* Liquid blob trail — mix-blend-mode: difference inverts it */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: liquidX,
          y: liquidY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "#ffffff",
          mixBlendMode: "difference",
          borderRadius: BLOB_SHAPES[blobIndex],
        }}
        animate={{
          width: hovered ? 72 : 44,
          height: hovered ? 72 : 44,
          opacity: visible ? 1 : 0,
          scale: hovered ? 1.15 : 1,
          borderRadius: BLOB_SHAPES[blobIndex],
        }}
        transition={{
          width: { duration: 0.3, ease: "easeOut" },
          height: { duration: 0.3, ease: "easeOut" },
          opacity: { duration: 0.2 },
          scale: { duration: 0.3 },
          borderRadius: { duration: 0.42, ease: "easeInOut" },
        }}
      />

      {/* Sharp dot — instant follow, also inverted */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "#ffffff",
          mixBlendMode: "difference",
          width: 6,
          height: 6,
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
