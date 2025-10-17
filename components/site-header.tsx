import Link from "next/link"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  return (
    <header className={cn("bg-card border-b")}>
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="rounded-md bg-primary/10 px-2 py-1 text-sm font-semibold text-primary">JC</span>
          <span className="text-lg font-semibold text-foreground text-pretty">Jarurat Care</span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6">
            <li>
              <Link className="text-sm text-foreground/80 hover:text-foreground transition-colors" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="text-sm text-foreground/80 hover:text-foreground transition-colors" href="/patients">
                Patients
              </Link>
            </li>
            <li>
              <Link className="text-sm text-foreground/80 hover:text-foreground transition-colors" href="/about">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
