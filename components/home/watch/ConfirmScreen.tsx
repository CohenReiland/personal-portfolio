import { motion } from "framer-motion";
import { Activity, Check, X } from "lucide-react";

type ConfirmScreenProps = {
  onCancel: () => void;
  onStart: () => void;
};

export default function ConfirmScreen({
  onCancel,
  onStart,
}: ConfirmScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-(--watch-screen) text-center"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-accent/20 text-accent">
        <Activity size={24} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h2 className="mt-2 text-[19px] font-bold tracking-tight text-foreground">
        Career Stats
      </h2>
      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
        Press start to begin
      </p>

      <div className="mt-4 flex gap-5">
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
  );
}
