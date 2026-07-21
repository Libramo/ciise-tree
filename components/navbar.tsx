import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur">
      <Link href="/" className="flex items-baseline gap-2">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Ciise Abtirsimo
        </span>
      </Link>
      <nav className="flex items-center gap-1">
        <Link
          href="/tree"
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
        >
          Tree
        </Link>
      </nav>
    </header>
  );
}
