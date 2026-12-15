import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ProfileScreen from "./ProfileScreen";
import GraduationScreen from "./GraduationScreen";
import StatsScreen from "./StatsScreen";
import type { RunningStats } from "@/services/garmin";

const screens = [
  {
    id: "profile",
    component: ({ imageSrc }: WatchProps) => (
      <ProfileScreen imageSrc={imageSrc} />
    ),
  },
  {
    id: "stats",
    component: ({ runningStats }: WatchProps) => (
      <StatsScreen stats={runningStats} />
    ),
  },
  {
    id: "graduation",
    component: () => <GraduationScreen />,
  },
];

// Text and position for each button label
const labels = [
  { text: "LIGHT", position: "left-[76px] top-[158px] -rotate-60" },
  { text: "UP", position: "left-[57px] top-[230px] rotate-90" },
  { text: "DOWN", position: "left-[76px] top-[302px] rotate-60" },
  { text: "START", position: "left-[324px] top-[158px] rotate-60" },
  { text: "BACK", position: "left-[324px] top-[302px] -rotate-60" },
];

const buttonStyle = "absolute h-[32px] w-[12px] rounded bg-(--watch-button)";

type WatchProps = {
  imageSrc: string;
  runningStats: RunningStats | null;
};

export default function Watch({ imageSrc, runningStats }: WatchProps) {
  const [screenIndex, setScreenIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const totalScreens = screens.length;

  const handleUp = () => {
    setDirection(-1);
    setScreenIndex((prev) => (prev === 0 ? totalScreens - 1 : prev - 1));
  };

  const handleDown = () => {
    setDirection(1);
    setScreenIndex((prev) => (prev === totalScreens - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative h-[460px] w-[400px] shrink-0 max-lg:[zoom:0.75]">
      {/* Straps */}
      <div className="absolute left-[130px] top-0 h-[70px] w-[140px] border border-t-0 border-(--watch-strap-border) bg-(--watch-strap)" />
      <div className="absolute bottom-0 left-[130px] h-[70px] w-[140px] border border-b-0 border-(--watch-strap-border) bg-(--watch-strap)" />
      {/* Strap loop on top, sizing holes on the bottom */}
      <div className="absolute left-[124px] top-[14px] h-[12px] w-[152px] rounded border border-(--watch-strap-border) bg-(--watch-strap)" />
      <div className="absolute left-[197px] top-[424px] size-[7px] rounded-full bg-(--watch-hole)" />
      <div className="absolute left-[197px] top-[440px] size-[7px] rounded-full bg-(--watch-hole)" />
      {/* Lugs that connect the straps to the case */}
      <div className="absolute left-[112px] top-[44px] h-[56px] w-[176px] rounded-t-2xl rounded-b-lg border border-(--watch-case-border) bg-(--watch-lug)" />
      <div className="absolute left-[112px] top-[360px] h-[56px] w-[176px] rounded-t-lg rounded-b-2xl border border-(--watch-case-border) bg-(--watch-lug)" />

      {/* Left side buttons */}
      <div className={`${buttonStyle} left-[49px] top-[130px] rotate-30`} />
      <button
        onClick={handleUp}
        type="button"
        aria-label="Previous screen"
        className={`${buttonStyle} left-[27px] top-[214px] cursor-pointer before:absolute before:-inset-3 active:translate-x-[2px]`}
      />
      <button
        onClick={handleDown}
        type="button"
        aria-label="Next screen"
        className={`${buttonStyle} left-[49px] top-[297px] -rotate-30 cursor-pointer before:absolute before:-inset-3 active:translate-x-[2px] active:-translate-y-[1px]`}
      />

      {/* Right side buttons */}
      <div
        className={`${buttonStyle} left-[339px] top-[130px] -rotate-30 inset-ring-2 inset-ring-accent`}
      />
      <div className={`${buttonStyle} left-[339px] top-[297px] rotate-30`} />

      {/* Case */}
      <div className="absolute left-[35px] top-[65px] size-[330px] rounded-full border border-(--watch-case-border) bg-linear-135 from-(--watch-case-from) to-(--watch-case-to) shadow-[0_30px_60px_rgba(0,0,0,0.22)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.55)]" />
      {/* Bezel */}
      <div className="absolute left-[45px] top-[75px] size-[310px] rounded-full bg-(--watch-bezel) inset-ring inset-ring-(--watch-bezel-ring)" />
      {labels.map(({ text, position }) => (
        <span
          key={text}
          aria-hidden="true"
          className={`absolute ${position} -translate-1/2 font-mono text-[8px] tracking-[0.16em] text-(--watch-label)`}
        >
          {text}
        </span>
      ))}

      {/* Screen */}
      <div className="absolute left-[69px] top-[99px] size-[262px] overflow-hidden rounded-full bg-(--watch-screen)">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={screens[screenIndex].id}
            custom={direction}
            initial={{ y: direction === 1 ? "100%" : "-100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: direction === 1 ? "-100%" : "100%", opacity: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          >
            {screens[screenIndex].component({ imageSrc, runningStats })}
          </motion.div>
        </AnimatePresence>
        {/* Glass highlight */}
        <div className="pointer-events-none absolute inset-0 bg-linear-135 from-white/35 to-transparent to-45% dark:from-white/8" />
      </div>
    </div>
  );
}
