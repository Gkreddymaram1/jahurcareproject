"use client"

import * as React from "react"
import useSWR from "swr"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Patient } from "@/types/patient"
import { PatientCard } from "@/components/patients/patient-card"
import { PatientDetailsDialog } from "@/components/patients/patient-details-dialog"
import { AddPatientForm } from "@/components/patients/add-patient-form"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to fetch patients")
  return (await res.json()) as Patient[]
}

export default function PatientsPage() {
  const { data, error, isLoading, mutate } = useSWR<Patient[]>("/api/patients", fetcher)
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<Patient | null>(null)
  const [open, setOpen] = React.useState(false)
  const [showAdd, setShowAdd] = React.useState(false)

  const patients = data ?? []

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter((p) => p.name.toLowerCase().includes(q))
  }, [patients, query])

  function handleView(p: Patient) {
    setSelected(p)
    setOpen(true)
  }

  function handleAdd(newPatient: Omit<Patient, "id">) {
    const added: Patient = { id: Date.now(), ...newPatient }
    // Optimistic update with SWR
    mutate([...(data ?? []), added], { revalidate: false })
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-pretty">Patients</h1>
          <p className="text-sm text-foreground/70">Browse and manage patient records.</p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients by name"
            aria-label="Search patients by name"
            className="w-72"
          />
          <Button variant="secondary" onClick={() => setShowAdd((v) => !v)} aria-expanded={showAdd}>
            {showAdd ? "Close Form" : "Add New Patient"}
          </Button>
        </div>
      </section>

      {showAdd && (
        <Card>
          <CardContent className="pt-6">
            <AddPatientForm onAdd={handleAdd} />
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-lg border bg-card p-4 animate-pulse space-y-3">
              <div className="h-5 w-1/2 bg-muted rounded" />
              <div className="h-4 w-1/3 bg-muted rounded" />
              <div className="h-4 w-2/3 bg-muted rounded" />
              <div className="h-9 w-32 bg-muted rounded" />
            </div>
          ))}
        </section>
      )}

      {error && (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Failed to load patients. Please try again.
        </div>
      )}

      {!isLoading && !error && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PatientCard key={p.id} patient={p} onView={handleView} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-sm text-foreground/70">No patients match your search.</div>
          )}
        </section>
      )}

      <PatientDetailsDialog open={open} onOpenChange={setOpen} patient={selected} />
    </main>
  )
}
