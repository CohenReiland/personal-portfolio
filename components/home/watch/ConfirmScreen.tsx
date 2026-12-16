import { motion } from "framer-motion";
import { Activity, Check, X } from "lucide-react";

type ConfirmScreenProps = {
  onCancel?: () => void;
  onStart?: () => void;
  // Plays the animation that leads into the stats
  starting?: boolean;
};

export default function ConfirmScreen({
  onCancel,
  onStart,
  starting = false,
}: ConfirmScreenProps) {
  return (
    <motion.div
      initial={{ opacity: starting ? 1 : 0 }}
      animate={{ opacity: starting ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={starting ? { delay: 0.6, duration: 0.3 } : { duration: 0.2 }}
      className={`absolute inset-0 flex flex-col items-center justify-center bg-(--watch-screen) text-center ${
        starting ? "rounded-full" : ""
      }`}
    >
      <motion.span
        initial={{ opacity: 1 }}
        animate={starting ? { scale: [1, 1.2, 1], opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.45, opacity: { delay: 0.4, duration: 0.2 } }}
        className="flex size-12 items-center justify-center rounded-full bg-accent/20 text-accent"
      >
        <Activity size={24} strokeWidth={1.75} aria-hidden="true" />
      </motion.span>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: starting ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="mt-2 text-[19px] font-bold tracking-tight text-foreground">
          Career Stats
        </h2>
        <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
          Press start to begin
        </p>

        <div className="mt-4 flex justify-center gap-5">
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:text-foreground"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onStart}
            aria-label="Start Career Stats"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-accent text-background transition-opacity hover:opacity-90"
          >
            <Check size={20} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
