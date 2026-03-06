import { db } from "./server/db";
import { users, doctorProfiles, pharmacistProfiles, medications } from "./shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Insert a test patient
  const [patient] = await db.insert(users).values({
    email: "patient@example.com",
    firstName: "Test",
    lastName: "Patient",
    role: "patient",
  }).returning();

  // Insert a test doctor
  const [doctorUser] = await db.insert(users).values({
    email: "doctor@example.com",
    firstName: "Dr. House",
    lastName: "MD",
    role: "doctor",
  }).returning();

  await db.insert(doctorProfiles).values({
    userId: doctorUser.id,
    specialty: "General Practice",
    licenseNumber: "MD123456",
    consultationFee: 100,
    bio: "Experienced general practitioner with 15 years of clinical practice.",
    location: "Tunis",
  });

  // Insert a test pharmacist
  const [pharmacistUser] = await db.insert(users).values({
    email: "pharmacist@example.com",
    firstName: "Pharma",
    lastName: "Steve",
    role: "pharmacist",
  }).returning();

  const [pharmacy] = await db.insert(pharmacistProfiles).values({
    userId: pharmacistUser.id,
    pharmacyName: "Central Pharmacy",
    licenseNumber: "PH987654",
    address: "Avenue Habib Bourguiba, Tunis",
  }).returning();

  // Add some medications
  await db.insert(medications).values([
    {
      pharmacyId: pharmacy.id,
      name: "Paracetamol 500mg",
      category: "Pain Relief",
      price: 5,
      stock: 100,
      requiresPrescription: false,
    },
    {
      pharmacyId: pharmacy.id,
      name: "Amoxicillin 250mg",
      category: "Antibiotics",
      price: 12,
      stock: 50,
      requiresPrescription: true,
    }
  ]);

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
