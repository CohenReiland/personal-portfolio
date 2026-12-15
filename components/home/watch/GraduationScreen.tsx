import Image from "next/image";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export default function GraduationScreen() {
  const graduationDate = new Date("2027-05-15T00:00:00");
  const timeLeft = graduationDate.getTime() - new Date().getTime();
  const daysLeft = Math.max(0, Math.ceil(timeLeft / MS_PER_DAY));

  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 text-center uppercase">
      <Image
        src="/ndsu-logo.png"
        alt="NDSU Logo"
        width={72}
        height={72}
        className="h-10 object-cover"
      />
      <div>
        <p className="text-[12px] font-semibold tracking-[0.16em] text-foreground">
          Computer Science
        </p>
        <p className="text-[10px] tracking-[0.16em] text-muted">
          NDSU · Class of 2027
        </p>
      </div>
      <p className="mt-1 text-[56px] font-bold leading-none tracking-tight tabular-nums text-foreground">
        {daysLeft}
      </p>
      <p className="text-[11px] tracking-[0.16em] text-muted">Days to go</p>
    </div>
  );
}
