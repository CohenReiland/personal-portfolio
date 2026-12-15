import type { RunningStats } from "@/services/garmin";

type StatsScreenProps = {
  stats: RunningStats | null;
};

export default function StatsScreen({ stats }: StatsScreenProps) {
  if (!stats) {
    return (
      <div className="flex size-full items-center justify-center text-xs text-muted">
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
    <div className="flex size-full flex-col items-center justify-center text-center uppercase">
      <h2 className="text-[12px] font-bold tracking-[0.16em] text-foreground">
        Running Stats
      </h2>
      <p className="text-[10px] normal-case text-muted">
        Garmin Forerunner 165
      </p>

      <p className="mt-2 text-[42px] font-bold leading-none tracking-tight tabular-nums text-foreground">
        {miles.toFixed(1)}
      </p>
      <p className="mt-1 text-[11px] tracking-[0.16em] text-muted">
        Total miles
      </p>

      <div className="my-3 h-px w-40 bg-border" />

      <div className="grid w-45 grid-cols-3">
        <Stat label="Runs" value={runs.toString()} />
        <Stat label="Pace" value={`${paceMinutes}'${paceSeconds}"`} />
        <Stat label="Hours" value={hours.toFixed(1)} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[16px] font-semibold tabular-nums text-foreground">
        {value}
      </p>
      <p className="text-[10px] tracking-widest text-muted">{label}</p>
    </div>
  );
}
