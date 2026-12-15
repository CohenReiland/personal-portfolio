export default function Footer() {
  return (
    <div className="mt-16 text-muted">
      <p>
        © {new Date().getFullYear()} Cohen Reiland. Built with Next.js and
        Tailwind CSS.
      </p>
    </div>
  );
}
