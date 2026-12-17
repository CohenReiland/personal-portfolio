"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import ConfirmScreen from "./ConfirmScreen";
import ProfileScreen from "./ProfileScreen";
import GraduationScreen from "./GraduationScreen";
import ScreenSlider, { useScreens } from "./ScreenSlider";
import StatsScreen from "./StatsScreen";
import CareerStats from "../stats/CareerStats";
import type { StatPageProps } from "../stats/StatPage";
import type { RunningStats } from "@/services/garmin";

// Text and position for each button label
const labels = [
  { text: "LIGHT", position: "left-[76px] top-[158px] -rotate-60" },
  { text: "UP", position: "left-[57px] top-[230px] rotate-90" },
  { text: "DOWN", position: "left-[76px] top-[302px] rotate-60" },
  { text: "START", position: "left-[324px] top-[158px] rotate-60" },
  { text: "BACK", position: "left-[324px] top-[302px] -rotate-60" },
];

const buttonStyle = "absolute h-[32px] w-[12px] rounded bg-(--watch-button)";
// Makes the area you can press bigger than the button
const pressStyle =
  "cursor-pointer before:absolute before:-inset-3 max-lg:before:-inset-5";
// Blue outline and glow on start button
const glowStyle =
  "inset-ring-2 inset-ring-accent hover:inset-ring-transparent after:absolute after:inset-0 after:rounded after:opacity-0 after:shadow-[0_0_10px_2px_var(--accent)] after:transition-shadow after:duration-300 hover:after:shadow-none motion-safe:after:animate-glow";

// Hides this watch behind the full-screen one, then fades it back in as that closes
const hiddenStyle =
  "opacity-0 transition-opacity duration-200 has-[+dialog[data-phase=closing]]:opacity-100 has-[+dialog[data-phase=closing]]:delay-450";

type WatchProps = {
  imageSrc: string;
  runningStats: RunningStats | null;
  statPages: StatPageProps[];
};

export default function Watch({
  imageSrc,
  runningStats,
  statPages,
}: WatchProps) {
  const [confirming, setConfirming] = useState(false);
  const { toggleTheme } = useTheme();
  const caseRef = useRef<HTMLDivElement>(null);
  // Where the case was when the stats opened
  const [statsFrom, setStatsFrom] = useState<DOMRect | null>(null);

  const screens = [
    <ProfileScreen key="profile" imageSrc={imageSrc} />,
    <StatsScreen key="stats" stats={runningStats} />,
    <GraduationScreen key="graduation" />,
  ];

  const { step, direction, screenIndex, changeScreen } = useScreens(
    screens.length,
  );

  const openStats = () => {
    setConfirming(false);
    setStatsFrom(caseRef.current?.getBoundingClientRect() ?? null);
  };

  const closeStats = () => {
    setStatsFrom(null);

    // Remove #stats so refreshing doesn't open it again
    if (window.location.hash === "#stats") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  // Links that end in #stats open the stats right away
  const openFromLink = useEffectEvent(() => {
    if (window.location.hash === "#stats") openStats();
  });

  useEffect(() => {
    const handleHashChange = () => openFromLink();

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <>
      <div
        className={`relative h-[460px] w-[400px] shrink-0 max-lg:[zoom:0.75] ${
          statsFrom ? hiddenStyle : ""
        }`}
      >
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
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Switch theme"
          className={`${buttonStyle} ${pressStyle} left-[49px] top-[130px] rotate-30 active:translate-x-[2px] active:translate-y-[1px]`}
        />
        <button
          onClick={() => !confirming && changeScreen(-1)}
          type="button"
          aria-label="Previous screen"
          className={`${buttonStyle} ${pressStyle} left-[27px] top-[214px] active:translate-x-[2px]`}
        />
        <button
          onClick={() => !confirming && changeScreen(1)}
          type="button"
          aria-label="Next screen"
          className={`${buttonStyle} ${pressStyle} left-[49px] top-[297px] -rotate-30 active:translate-x-[2px] active:-translate-y-[1px]`}
        />

        {/* Right side buttons */}
        <button
          onClick={confirming ? openStats : () => setConfirming(true)}
          type="button"
          aria-label="Start"
          className={`${buttonStyle} ${pressStyle} ${
            confirming ? "" : glowStyle
          } left-[339px] top-[130px] -rotate-30 transition-shadow duration-300 active:-translate-x-[2px] active:translate-y-[1px]`}
        />
        <button
          onClick={() => setConfirming(false)}
          type="button"
          aria-label="Back"
          className={`${buttonStyle} ${pressStyle} left-[339px] top-[297px] rotate-30 active:-translate-x-[2px] active:-translate-y-[1px]`}
        />

        {/* Case */}
        <div
          ref={caseRef}
          className="absolute left-[35px] top-[65px] size-[330px] rounded-full border border-(--watch-case-border) bg-linear-135 from-(--watch-case-from) to-(--watch-case-to) shadow-[0_30px_60px_rgba(0,0,0,0.22)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
        />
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
          <ScreenSlider step={step} direction={direction}>
            {screens[screenIndex]}
          </ScreenSlider>
          {/* Glass highlight */}
          <div className="pointer-events-none absolute inset-0 bg-linear-135 from-white/35 to-transparent to-45% dark:from-white/8" />
          {/* Screen indicator, always white on the photo because it's dark */}
          <div
            aria-hidden="true"
            className={`absolute left-[12px] top-1/2 flex -translate-y-1/2 flex-col gap-[6px] transition-colors duration-300 ${
              screenIndex === 0 ? "text-white" : "text-foreground"
            }`}
          >
            {screens.map((screen, index) => (
              <div
                key={screen.key}
                className={`w-[5px] rounded-full bg-current transition-all duration-300 ${
                  index === screenIndex ? "h-[14px]" : "h-[5px] opacity-40"
                }`}
              />
            ))}
          </div>
          <AnimatePresence>
            {confirming && (
              <ConfirmScreen
                onCancel={() => setConfirming(false)}
                onStart={openStats}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
      {statsFrom && (
        <CareerStats
          pages={statPages}
          smallCase={statsFrom}
          onClose={closeStats}
        />
      )}
    </>
  );
}
