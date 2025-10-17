"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { Patient } from "@/types/patient"

export function AddPatientForm({
  onAdd,
  className,
}: {
  onAdd: (p: Omit<Patient, "id">) => void
  className?: string
}) {
  const [name, setName] = React.useState("")
  const [age, setAge] = React.useState<string>("")
  const [contact, setContact] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [notes, setNotes] = React.useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsedAge = Number.parseInt(age, 10)
    if (!name || Number.isNaN(parsedAge) || !contact) {
      // basic guard
      return
    }
    onAdd({ name, age: parsedAge, contact, email, address, notes })
    setName("")
    setAge("")
    setContact("")
    setEmail("")
    setAddress("")
    setNotes("")
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-3", className)} aria-label="Add new patient">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-sm text-foreground/80" htmlFor="name">
            Name
          </label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder=" Enter Patient Full name" />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-foreground/80" htmlFor="age">
            Age
          </label>
          <Input id="age" value={age} inputMode="numeric" onChange={(e) => setAge(e.target.value)} placeholder="Enter Patient Age" />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-foreground/80" htmlFor="Enter Patient contact">
            Contact
          </label>
          <Input
            id="contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+91 xxxxx xxxxx"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-foreground/80" htmlFor="Enter Patient email">
            Email (optional)
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
          />
        </div>
        <div className="md:col-span-2 space-y-1">
          <label className="text-sm text-foreground/80" htmlFor=" Enter Patient address">
            Address (optional)
          </label>
          <Input
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="City, Country"
          />
        </div>
        <div className="md:col-span-2 space-y-1">
          <label className="text-sm text-foreground/80" htmlFor="notes">
            Notes (optional)
          </label>
          <Input id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Medical notes..." />
        </div>
      </div>
      <Button type="submit" className="mt-2">
        Add Patient
      </Button>
    </form>
  )
}
