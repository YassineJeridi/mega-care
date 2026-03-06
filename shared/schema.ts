import { pgTable, text, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

export const doctorProfiles = pgTable("doctor_profiles", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: text("user_id").notNull(),
  specialty: text("specialty").notNull(),
  licenseNumber: text("license_number").notNull(),
  consultationFee: integer("consultation_fee").notNull(),
  bio: text("bio"),
  location: text("location"),
});

export const pharmacistProfiles = pgTable("pharmacist_profiles", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: text("user_id").notNull(),
  pharmacyName: text("pharmacy_name").notNull(),
  licenseNumber: text("license_number").notNull(),
  address: text("address").notNull(),
});

export const appointments = pgTable("appointments", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  patientId: text("patient_id").notNull(),
  doctorId: integer("doctor_id").notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  status: text("status").notNull().default('pending'), // pending, confirmed, completed, cancelled
  reason: text("reason").notNull(),
  meetLink: text("meet_link"),
});

export const medicalRecords = pgTable("medical_records", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  patientId: text("patient_id").notNull(),
  bloodType: text("blood_type"),
  allergies: text("allergies"),
  chronicConditions: text("chronic_conditions"),
  medications: text("medications"),
});

export const medications = pgTable("medications", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  pharmacyId: integer("pharmacy_id").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: integer("price").notNull(),
  stock: integer("stock").notNull().default(0),
  requiresPrescription: boolean("requires_prescription").default(false),
  imageUrl: text("image_url"),
});

export const orders = pgTable("orders", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  patientId: text("patient_id").notNull(),
  pharmacyId: integer("pharmacy_id").notNull(),
  items: jsonb("items").notNull(), 
  totalAmount: integer("total_amount").notNull(),
  deliveryAddress: text("delivery_address").notNull(),
  status: text("status").notNull().default('pending'), // pending, confirmed, preparing, ready, delivered
  prescriptionUrl: text("prescription_url"),
});

export const insertDoctorProfileSchema = createInsertSchema(doctorProfiles).omit({ id: true });
export const insertPharmacistProfileSchema = createInsertSchema(pharmacistProfiles).omit({ id: true });
export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true });
export const insertMedicalRecordSchema = createInsertSchema(medicalRecords).omit({ id: true });
export const insertMedicationSchema = createInsertSchema(medications).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true });

export type DoctorProfile = typeof doctorProfiles.$inferSelect;
export type PharmacistProfile = typeof pharmacistProfiles.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;
export type MedicalRecord = typeof medicalRecords.$inferSelect;
export type Medication = typeof medications.$inferSelect;
export type Order = typeof orders.$inferSelect;

export type InsertDoctorProfile = z.infer<typeof insertDoctorProfileSchema>;
export type InsertPharmacistProfile = z.infer<typeof insertPharmacistProfileSchema>;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type InsertMedicalRecord = z.infer<typeof insertMedicalRecordSchema>;
export type InsertMedication = z.infer<typeof insertMedicationSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export const authLoginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const authRegisterSchema = z.object({
  username: z.string(),
  password: z.string(),
  role: z.enum(['patient', 'doctor', 'pharmacist', 'admin']),
  name: z.string(),
});
