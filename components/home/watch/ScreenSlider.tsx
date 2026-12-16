import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

// Screen being displayed 
const center = { y: "0%", opacity: 1 };

// Moves the screen depending on direction
const slide = {
  enter: (direction: number) => ({ y: `${direction * 100}%`, opacity: 1 }),
  center,
  exit: (direction: number) => ({ y: `${direction * -100}%`, opacity: 1 }),
};

// Used instead of the slide when someone has animations turned off
const fade = {
  enter: { y: "0%", opacity: 0 },
  center,
  exit: { y: "0%", opacity: 0 },
};

// Keeps track of which screen is showing
export function useScreens(count: number) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const changeScreen = (newDirection: number) => {
    setDirection(newDirection);
    setStep((prev) => prev + newDirection);
  };

  // Loops around at both ends
  const screenIndex = ((step % count) + count) % count;

  return { step, direction, screenIndex, changeScreen };
}

type ScreenSliderProps = {
  step: number;
  direction: number;
  children: ReactNode;
};

// Slides the old screen out and the new one in when the step changes.
export default function ScreenSlider({
  step,
  direction,
  children,
}: ScreenSliderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} custom={direction}>
      <motion.div
        key={step}
        custom={direction}
        variants={reduceMotion ? fade : slide}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
