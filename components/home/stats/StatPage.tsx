export type StatPageProps = {
  title: string;
  value: string;
  unit: string;
  fields: { label: string; value: string }[];
  source: string;
};

// A generic component for displaying a stat with optional fields and source.
export default function StatPage({
  title,
  value,
  unit,
  fields,
  source,
}: StatPageProps) {
  return (
    <div className="@container size-full">
      <div className="flex size-full flex-col items-center justify-center text-center">
        <h2 className="font-mono text-[max(11px,2.3cqw)] font-medium uppercase tracking-[0.2em] text-accent">
          {title}
        </h2>
        <p className="mt-[3.5cqw] text-[19cqw] font-bold leading-none tracking-tighter tabular-nums text-foreground">
          {value}
        </p>
        <p className="mt-[1.3cqw] text-[max(12px,2.5cqw)] text-muted">{unit}</p>

        {fields.length > 0 && (
          <dl className="mt-[5cqw] flex justify-center divide-x divide-border border-t border-border pt-[3.5cqw]">
            {fields.map((field) => (
              <div key={field.label} className="min-w-[15cqw] px-[3.5cqw]">
                <dt className="text-[max(9px,1.6cqw)] uppercase tracking-[0.14em] text-muted">
                  {field.label}
                </dt>
                <dd className="mt-[0.8cqw] text-[max(15px,3.8cqw)] font-semibold tracking-tight tabular-nums text-foreground">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className="mt-[4cqw] font-mono text-[max(9px,1.6cqw)] text-muted">
          {source}
        </p>
      </div>
    </div>
  );
}
