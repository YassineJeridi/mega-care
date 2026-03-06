import { db } from "./db";
import { eq, and } from "drizzle-orm";
import {
  users, doctorProfiles, pharmacistProfiles, appointments,
  medicalRecords, medications, orders,
  type User, type DoctorProfile, type PharmacistProfile,
  type Appointment, type MedicalRecord, type Medication, type Order,
  type InsertDoctorProfile, type InsertPharmacistProfile, type InsertAppointment,
  type InsertMedicalRecord, type InsertMedication, type InsertOrder
} from "@shared/schema";

export interface IStorage {
  // Doctors
  getDoctors(): Promise<{id: number, userId: string, specialty: string, licenseNumber: string, consultationFee: number, bio: string | null, location: string | null, user: User}[]>;
  createDoctorProfile(profile: InsertDoctorProfile): Promise<DoctorProfile>;

  // Pharmacists
  createPharmacistProfile(profile: InsertPharmacistProfile): Promise<PharmacistProfile>;

  // Appointments
  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByPatient(patientId: string): Promise<Appointment[]>;
  getAppointmentsByDoctor(doctorId: number): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined>;

  // Medical Records
  getMedicalRecord(patientId: string): Promise<MedicalRecord | undefined>;
  upsertMedicalRecord(patientId: string, record: Partial<InsertMedicalRecord>): Promise<MedicalRecord>;

  // Medications
  getMedications(): Promise<Medication[]>;
  createMedication(medication: InsertMedication): Promise<Medication>;

  // Orders
  getOrders(): Promise<Order[]>;
  getOrdersByPatient(patientId: string): Promise<Order[]>;
  getOrdersByPharmacy(pharmacyId: number): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getDoctors() {
    const rows = await db.select({
      id: doctorProfiles.id,
      userId: doctorProfiles.userId,
      specialty: doctorProfiles.specialty,
      licenseNumber: doctorProfiles.licenseNumber,
      consultationFee: doctorProfiles.consultationFee,
      bio: doctorProfiles.bio,
      location: doctorProfiles.location,
      user: users
    }).from(doctorProfiles).innerJoin(users, eq(doctorProfiles.userId, users.id));
    return rows;
  }

  async createDoctorProfile(profile: InsertDoctorProfile): Promise<DoctorProfile> {
    const [p] = await db.insert(doctorProfiles).values(profile).returning();
    return p;
  }

  async createPharmacistProfile(profile: InsertPharmacistProfile): Promise<PharmacistProfile> {
    const [p] = await db.insert(pharmacistProfiles).values(profile).returning();
    return p;
  }

  async getAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments);
  }

  async getAppointmentsByPatient(patientId: string): Promise<Appointment[]> {
    return await db.select().from(appointments).where(eq(appointments.patientId, patientId));
  }

  async getAppointmentsByDoctor(doctorId: number): Promise<Appointment[]> {
    return await db.select().from(appointments).where(eq(appointments.doctorId, doctorId));
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const [app] = await db.insert(appointments).values(appointment).returning();
    return app;
  }

  async updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined> {
    const [app] = await db.update(appointments).set({ status }).where(eq(appointments.id, id)).returning();
    return app || undefined;
  }

  async getMedicalRecord(patientId: string): Promise<MedicalRecord | undefined> {
    const [record] = await db.select().from(medicalRecords).where(eq(medicalRecords.patientId, patientId));
    return record || undefined;
  }

  async upsertMedicalRecord(patientId: string, updates: Partial<InsertMedicalRecord>): Promise<MedicalRecord> {
    const existing = await this.getMedicalRecord(patientId);
    if (existing) {
      const [updated] = await db.update(medicalRecords).set(updates).where(eq(medicalRecords.patientId, patientId)).returning();
      return updated;
    } else {
      const [created] = await db.insert(medicalRecords).values({ patientId, ...updates } as any).returning();
      return created;
    }
  }

  async getMedications(): Promise<Medication[]> {
    return await db.select().from(medications);
  }

  async createMedication(medication: InsertMedication): Promise<Medication> {
    const [m] = await db.insert(medications).values(medication).returning();
    return m;
  }

  async getOrders(): Promise<Order[]> {
    return await db.select().from(orders);
  }

  async getOrdersByPatient(patientId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.patientId, patientId));
  }

  async getOrdersByPharmacy(pharmacyId: number): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.pharmacyId, pharmacyId));
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [o] = await db.insert(orders).values(order).returning();
    return o;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order | undefined> {
    const [o] = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
    return o || undefined;
  }
}

export const storage = new DatabaseStorage();
