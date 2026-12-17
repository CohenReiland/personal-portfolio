import { motion, useReducedMotion } from "framer-motion";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { useTheme } from "@/components/ThemeProvider";
import ConfirmScreen from "../watch/ConfirmScreen";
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

const CASE_SIZE = 0.95;
const SMALL_CASE = 330; // Width of the small watch case in pixels
const SCROLL_WAIT = 700;
const SWIPE_DISTANCE = 40;
const ease = [0.65, 0, 0.35, 1] as const;

// Get the starting position for the zoom animation based on the watch position.
function getZoomStart(smallCase: DOMRect) {
  const { innerWidth, innerHeight } = window;
  const size = Math.min(innerWidth, innerHeight);

  return {
    x: smallCase.left + smallCase.width / 2 - innerWidth / 2,
    y: smallCase.top + smallCase.height / 2 - innerHeight / 2,
    scale: smallCase.width / (size * CASE_SIZE),
  };
}

type CareerStatsProps = {
  pages: StatPageProps[];
  smallCase: DOMRect;
  onClose: () => void;
};

// The watch in full screen.
export default function CareerStats({
  pages,
  smallCase,
  onClose,
}: CareerStatsProps) {
  const { toggleTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomStart] = useState(() => getZoomStart(smallCase));
  const [phase, setPhase] = useState<"opening" | "open" | "closing">("opening");
  const { step, direction, screenIndex, changeScreen } = useScreens(
    pages.length,
  );

  // showModal keeps focus inside and makes Esc close it
  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  // Prevent the watch from scrolling during the animation
  const lastScroll = useRef(0);
  const scrollPages = useEffectEvent((newDirection: number) => {
    const now = Date.now();
    if (phase === "closing" || now - lastScroll.current < SCROLL_WAIT) return;

    lastScroll.current = now;
    changeScreen(newDirection);
  });

  // Add scroll wheel and arrow keys to change the page
  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;

      event.preventDefault();
      if (Math.abs(event.deltaY) > 8) scrollPages(event.deltaY > 0 ? 1 : -1);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowDown", "ArrowUp", "Escape"].includes(event.key)) return;

      // Prevent closing the page until the zoom animation is done
      event.preventDefault();
      if (event.key === "Escape") setPhase("closing");
      else scrollPages(event.key === "ArrowDown" ? 1 : -1);
    };

    // Prevents scrolling on the background page
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Swiping up goes to the next page
  const touchStart = useRef<number | null>(null);
  const handleTouchStart = (event: TouchEvent) => {
    // Two fingers means zooming
    touchStart.current =
      event.touches.length === 1 ? event.touches[0].clientY : null;
  };
  const handleTouchEnd = (event: TouchEvent) => {
    if (touchStart.current === null || phase === "closing") return;

    const moved = touchStart.current - event.changedTouches[0].clientY;
    if (Math.abs(moved) > SWIPE_DISTANCE) changeScreen(moved > 0 ? 1 : -1);
    touchStart.current = null;
  };

  const closing = phase === "closing";
  const transition = { duration: closing ? 0.7 : 0.9, ease };

  // Fade the watch instead of zooming when someone has animations turned off
  const fullScreen = { x: 0, y: 0, scale: 1, opacity: 1 };
  const reduceMotion = useReducedMotion();
  const watchStart = reduceMotion
    ? { ...fullScreen, opacity: 0 }
    : { ...fullScreen, ...zoomStart };
  // Makes the confirm screen match the size it had on the small watch
  const confirmScale = smallCase.width / zoomStart.scale / SMALL_CASE;
  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: closing ? 0 : 1 },
    transition,
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => {
        // Also zoom out for other ways to close
        event.preventDefault();
        setPhase("closing");
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-phase={phase}
      aria-label="Career Stats"
      className="h-dvh touch-pinch-zoom max-h-none w-screen max-w-none place-items-center overflow-hidden bg-transparent text-foreground backdrop:bg-transparent open:grid"
    >
      {/* Background that covers the page */}
      <motion.div
        {...fade}
        className="absolute inset-0 bg-background dark:bg-[#050607]"
      >
        <p className="absolute bottom-7 left-8 hidden font-mono text-xs tracking-wider text-muted lg:block">
          UP / DOWN or scroll - BACK or Esc to exit
        </p>
      </motion.div>

      {/* Positions are percents so the watch fits any screen */}
      <motion.div
        initial={watchStart}
        animate={closing ? { ...watchStart, opacity: 0 } : fullScreen}
        // Once it's back in place, fade into the small watch
        transition={
          closing && !reduceMotion
            ? { ...transition, opacity: { delay: 0.65, duration: 0.25 } }
            : transition
        }
        onAnimationComplete={() =>
          closing ? dialogRef.current?.close() : setPhase("open")
        }
        className="@container relative size-[min(100dvw,100dvh)]"
      >
        {/* Lugs that run off the top and bottom of the page */}
        <motion.div {...fade} className="absolute inset-0">
          <div className={`${lugStyle} bottom-[93.3%] rounded-b-3xl`} />
          <div className={`${lugStyle} top-[93.3%] rounded-t-3xl`} />
        </motion.div>

        {/* Left side buttons */}
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Switch theme"
          className={`${buttonStyle} ${pressStyle} left-[6.7%] top-[22.4%] rotate-30 active:translate-x-[2px] active:translate-y-[1px]`}
        />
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
        <div className={`${buttonStyle} left-[91.3%] top-[22.4%] -rotate-30`} />
        <button
          onClick={() => setPhase("closing")}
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
          {/* Clears the screen before the small watch's photo shows */}
          <motion.div
            animate={{ opacity: closing ? 0 : 1 }}
            initial={false}
            transition={{ delay: 0.3, duration: 0.3 }}
            className="absolute inset-0"
          >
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
          </motion.div>
          {/* Starts as the confirm screen, then fades into the first page */}
          {phase === "opening" && !reduceMotion && (
            <div
              inert
              style={{ scale: confirmScale }}
              className="absolute left-1/2 top-1/2 size-[310px] -translate-1/2"
            >
              <ConfirmScreen starting />
            </div>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}
