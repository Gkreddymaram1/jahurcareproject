import { NextResponse } from "next/server"

export async function GET() {
  // Simple mock dataset
  const patients = [
    {
      id: 1,
      name: "GKreddy Maram",
      age: 24,
      contact: "+91 84765 45678",
      email: "gkreddy@example.com",
      address: "hydrabad, IN",
      notes: "Allergic to penicillin",
    },
    {
      id: 2,
      name: "Krishna",
      age: 28,
      contact: "+91 98765 11722",
      email: "krisha@example.com",
      address: "vijayawada, AP ,IN",
      notes: "Recovering from ankle sprain",
    },
    {
      id: 3,
      name: "Ravi",
      age: 35,
      contact: "+91 96402 90944",
      email: "ravi@example.com",
      address: "Bengaluru,KA, IN",
      notes: "Type 2 Diabetes",
    },
    {
      id: 4,
      name: "Nani",
      age: 30,
      contact: "+91 91121 55566",
      email: "nani@example.com",
      address: "vijayawada,AP, IN",
      notes: "Hypertension",
    },
    {
      id: 5,
      name: "Vikram yadav",
      age: 45,
      contact: "+91 91212 77788",
      email: "vikramyadav@example.com",
      address: "ongole,AP, IN",
      notes: "Post-op checkup due",
    },
    {
      id: 6,
      name: "Kavya reddy",
      age: 37,
      contact: "+91 92345 99900",
      email: "kavyareddy@example.com",
      address: "guntur,AP, IN",
      notes: "Seasonal allergies",
    },
  ]
  return NextResponse.json(patients)
}
