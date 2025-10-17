import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <section className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-semibold text-pretty">Welcome to Jarurat Care</h1>
        <p className="text-foreground/80 leading-relaxed">
          A simple Patient Records Dashboard to browse, search, and view patient details. Built with modern web best
          practices.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/patients">View Patients</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/about">About</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
