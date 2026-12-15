import type { RunningStats } from "@/services/garmin";

type AboutRunStatsProps = {
  stats: RunningStats | null;
};

export default function AboutRunStats({ stats }: AboutRunStatsProps) {
  if (!stats) {
    return <p className="mt-8 text-sm text-muted">Running stats unavailable</p>;
  }

  const { runs, miles, seconds } = stats.thisYear;
  const hours = seconds / 3600;

  return (
    <div className="mt-8 flex flex-col items-center text-sm text-muted">
      <span className="text-[13px] tracking-widest">
        {stats.year} Running Stats
      </span>
      <span className="mt-1 mb-3 text-xs">Garmin Forerunner 165</span>
      <div className="flex gap-10">
        <Stat label="Runs" value={runs.toString()} />
        <Stat label="Distance" value={`${miles.toFixed(2)} mi`} />
        <Stat label="Time" value={`${hours.toFixed(1)} hrs`} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-base font-medium text-body">{value}</span>
      <span className="text-[10px] uppercase tracking-wide">{label}</span>
    </div>
  );
}
