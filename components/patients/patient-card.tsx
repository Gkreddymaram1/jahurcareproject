"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Patient } from "@/types/patient"

export function PatientCard({
  patient,
  onView,
}: {
  patient: Patient
  onView: (p: Patient) => void
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-pretty">{patient.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm text-foreground/80">
          Age: <span className="text-foreground">{patient.age}</span>
        </div>
        <div className="text-sm text-foreground/80">
          Contact: <span className="text-foreground">{patient.contact}</span>
        </div>
        <Button
          variant="default"
          className="mt-4"
          onClick={() => onView(patient)}
          aria-label={`View details for ${patient.name}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}
