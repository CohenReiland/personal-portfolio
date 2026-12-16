import { useEffect, useRef } from "react";
import ScreenSlider, { useScreens } from "../watch/ScreenSlider";
import StatPage, { type StatPageProps } from "./StatPage";

// Text and position for each button label
const labels = [
  { text: "LIGHT", position: "left-[10.8%] top-[27.3%] -rotate-60" },
  { text: "UP", position: "left-[4.7%] top-1/2 rotate-90" },
  { text: "DOWN", position: "left-[10.8%] top-[72.7%] rotate-60" },
  { text: "START", position: "left-[89.2%] top-[27.3%] rotate-60" },
  { text: "BACK", position: "left-[89.2%] top-[72.7%] -rotate-60" },
];

const buttonStyle = "absolute h-[6.2%] w-[2%] rounded-md bg-(--watch-button)";
// Makes the area you can press bigger than the button
const pressStyle = "cursor-pointer before:absolute before:-inset-5";
const lugStyle =
  "absolute left-[31.7%] h-screen w-[36.6%] border border-(--watch-case-border) bg-(--watch-lug)";

type CareerStatsProps = {
  pages: StatPageProps[];
  onClose: () => void;
};

// The watch in full screen.
export default function CareerStats({ pages, onClose }: CareerStatsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { step, direction, screenIndex, changeScreen } = useScreens(
    pages.length,
  );

  // showModal keeps focus inside and makes Esc close it
  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Career Stats"
      className="size-full max-h-none max-w-none place-items-center overflow-hidden bg-background dark:bg-[#050607] text-foreground open:grid"
    >
      {/* Positions are percents so the watch fits any screen */}
      <div className="@container relative size-[min(100dvw,100dvh)]">
        {/* Lugs that run off the top and bottom of the page */}
        <div className={`${lugStyle} bottom-[93.3%] rounded-b-3xl`} />
        <div className={`${lugStyle} top-[93.3%] rounded-t-3xl`} />

        {/* Left side buttons */}
        <div className={`${buttonStyle} left-[6.7%] top-[22.4%] rotate-30`} />
        <button
          onClick={() => changeScreen(-1)}
          type="button"
          aria-label="Previous stat"
          className={`${buttonStyle} ${pressStyle} left-[0.1%] top-[46.9%] active:translate-x-[2px]`}
        />
        <button
          onClick={() => changeScreen(1)}
          type="button"
          aria-label="Next stat"
          className={`${buttonStyle} ${pressStyle} left-[6.7%] top-[71.3%] -rotate-30 active:translate-x-[2px] active:-translate-y-[1px]`}
        />

        {/* Right side buttons */}
        <div
          className={`${buttonStyle} left-[91.3%] top-[22.4%] -rotate-30 inset-ring-2 inset-ring-accent`}
        />
        <button
          onClick={() => dialogRef.current?.close()}
          type="button"
          aria-label="Exit Career Stats"
          className={`${buttonStyle} ${pressStyle} left-[91.3%] top-[71.3%] rotate-30 active:-translate-x-[2px] active:-translate-y-[1px]`}
        />

        {/* Case */}
        <div className="absolute inset-[1.6%] rounded-full border border-(--watch-case-border) bg-linear-135 from-(--watch-case-from) to-(--watch-case-to) shadow-[0_40px_120px_rgba(0,0,0,0.22)] dark:shadow-[0_40px_120px_rgba(0,0,0,0.7)]" />
        {/* Bezel */}
        <div className="absolute inset-[3.3%] rounded-full bg-(--watch-bezel) inset-ring inset-ring-(--watch-bezel-ring)" />
        {labels.map(({ text, position }) => (
          <span
            key={text}
            aria-hidden="true"
            className={`absolute ${position} -translate-1/2 font-mono text-[max(6px,1.2cqw)] tracking-[0.18em] text-(--watch-label)`}
          >
            {text}
          </span>
        ))}

        {/* Screen */}
        <div className="absolute inset-[6%] overflow-hidden rounded-full bg-(--watch-screen)">
          <ScreenSlider step={step} direction={direction}>
            <StatPage {...pages[screenIndex]} />
          </ScreenSlider>
          {/* Glass highlight */}
          <div className="pointer-events-none absolute inset-0 bg-linear-135 from-white/35 to-transparent to-40% dark:from-white/6" />
          {/* Page indicator */}
          <div
            aria-hidden="true"
            className="absolute left-[3.8%] top-1/2 flex -translate-y-1/2 flex-col gap-[0.9cqw]"
          >
            {pages.map((page, index) => (
              <div
                key={page.title}
                className={`w-[0.8cqw] min-w-1 rounded-full bg-foreground transition-all duration-300 ${
                  index === screenIndex
                    ? "h-[2.5cqw] min-h-3"
                    : "h-[0.8cqw] min-h-1 opacity-40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="absolute bottom-7 left-8 hidden font-mono text-xs tracking-wider text-muted lg:block">
        UP / DOWN to browse · BACK or Esc to exit
      </p>
    </dialog>
  );
}
