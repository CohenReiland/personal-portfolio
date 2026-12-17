import type { RunningStats, RunTotals } from "@/services/garmin";

type AboutRunStatsProps = {
  stats: RunningStats | null;
};

export default function AboutRunStats({ stats }: AboutRunStatsProps) {
  return (
    <div className="flex flex-col gap-7 rounded-[18px] border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-foreground">Running</h3>
        <span className="font-mono text-xs text-muted">
          Garmin Forerunner 165
        </span>
      </div>

      {stats ? (
        <>
          <Totals label={`Year (${stats.year})`} totals={stats.thisYear} />
          <div className="h-px bg-border" />
          <Totals label="Lifetime" totals={stats.lifetime} />
        </>
      ) : (
        <p className="text-sm text-muted">Running stats unavailable</p>
      )}
    </div>
  );
}

function Totals({ label, totals }: { label: string; totals: RunTotals }) {
  const hours = totals.seconds / 3600;

  return (
    <div className="flex flex-col gap-3.5">
      <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
        {label}
      </h4>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <Stat label="Runs" value={totals.runs.toString()} />
        <Stat label="Distance" value={totals.miles.toFixed(1)} unit="mi" />
        <Stat label="Time" value={hours.toFixed(1)} unit="hrs" />
      </div>
    </div>
  );
}

type StatProps = {
  label: string;
  value: string;
  unit?: string;
};

function Stat({ label, value, unit }: StatProps) {
  return (
    <div>
      <p className="whitespace-nowrap text-xl font-semibold tracking-tight tabular-nums text-foreground sm:text-2xl xl:text-3xl">
        {value}
        {unit && (
          <span className="text-sm font-medium text-muted"> {unit}</span>
        )}
      </p>
      <p className="text-[13px] text-muted">{label}</p>
    </div>
  );
}
