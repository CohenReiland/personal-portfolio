import type { RunningStats } from "@/services/garmin";

type StatsScreenProps = {
  stats: RunningStats | null;
};

export default function StatsScreen({ stats }: StatsScreenProps) {
  if (!stats) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-muted">
        Running stats unavailable
      </div>
    );
  }

  const { runs, miles, seconds } = stats.lifetime;
  const hours = seconds / 3600;

  // Average pace as minutes and seconds per mile
  const pace = Math.round(seconds / miles);
  const paceMinutes = Math.floor(pace / 60);
  const paceSeconds = (pace % 60).toString().padStart(2, "0");

  return (
    <div className="w-full h-full flex items-center justify-center px-4">
      <div className="w-full rounded-3xl shadow-sm p-5 text-center">
        <h2 className="text-[12px] font-bold tracking-widest text-neutral-500 dark:text-neutral-300">
          RUNNING STATS
        </h2>
        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
          Garmin Forerunner 165
        </p>

        <div className="mt-0.5">
          <div className="text-3xl font-extrabold text-neutral-900 dark:text-white leading-none">
            {miles.toFixed(1)}
          </div>
          <div className="mt-1 text-[11px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400">
            Total Miles Run
          </div>
        </div>
        <div className="my-2 h-px bg-neutral-200 dark:bg-neutral-700" />

        <div className="grid grid-cols-3 gap-2">
          <Stat label="Runs" value={runs.toString()} />
          <Stat label="Avg Pace" value={`${paceMinutes}'${paceSeconds}"`} />
          <Stat label="Total Hours" value={hours.toFixed(1)} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-m font-semibold text-neutral-900 dark:text-white">
        {value}
      </span>
      <span className="text-[11px] tracking-widest text-neutral-500 dark:text-neutral-300">
        {label}
      </span>
    </div>
  );
}
