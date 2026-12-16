export default function Footer() {
  return (
    <footer className="mx-auto max-w-280 px-6 md:px-12 xl:px-16">
      <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-7 pb-10 text-[13px] text-muted">
        <p>© {new Date().getFullYear()} Cohen Reiland</p>
        <p>Built with Next.js · Hosted on Vercel</p>
      </div>
    </footer>
  );
}
