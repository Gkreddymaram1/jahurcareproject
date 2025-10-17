"use client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Patient } from "@/types/patient"

export function PatientDetailsDialog({
  open,
  onOpenChange,
  patient,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  patient: Patient | null
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="patient-details">
        <DialogHeader>
          <DialogTitle className="text-pretty">{patient?.name ?? "Patient Details"}</DialogTitle>
          <DialogDescription id="patient-details">Full information about the selected patient.</DialogDescription>
        </DialogHeader>

        {patient ? (
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-foreground/70">Age:</span> <span className="text-foreground">{patient.age}</span>
            </div>
            <div>
              <span className="text-foreground/70">Contact:</span>{" "}
              <span className="text-foreground">{patient.contact}</span>
            </div>
            {patient.email && (
              <div>
                <span className="text-foreground/70">Email:</span>{" "}
                <span className="text-foreground">{patient.email}</span>
              </div>
            )}
            {patient.address && (
              <div>
                <span className="text-foreground/70">Address:</span>{" "}
                <span className="text-foreground">{patient.address}</span>
              </div>
            )}
            {patient.notes && (
              <div>
                <span className="text-foreground/70">Notes:</span>{" "}
                <span className="text-foreground">{patient.notes}</span>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-foreground/70">No patient selected.</p>
        )}
      </DialogContent>
    </Dialog>
  )
}
