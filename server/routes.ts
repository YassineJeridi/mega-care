import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Doctors
  app.get(api.doctors.list.path, async (req, res) => {
    const doctors = await storage.getDoctors();
    res.json(doctors);
  });

  // Appointments
  app.get(api.appointments.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user?.claims?.sub;
    // Basic logic: if patient, get patient appointments. If doctor, get theirs. 
    // Simplified for MVP.
    const appointments = await storage.getAppointmentsByPatient(userId);
    res.json(appointments);
  });

  app.post(api.appointments.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.appointments.create.input.parse(req.body);
      // Ensure patientId matches the logged-in user
      input.patientId = req.user?.claims?.sub;
      const appt = await storage.createAppointment(input);
      res.status(201).json(appt);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.appointments.updateStatus.path, isAuthenticated, async (req, res) => {
    try {
      const { status } = api.appointments.updateStatus.input.parse(req.body);
      const appt = await storage.updateAppointmentStatus(Number(req.params.id), status);
      if (!appt) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      res.json(appt);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      throw err;
    }
  });

  // Medical Records
  app.get(api.medicalRecords.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user?.claims?.sub;
    const record = await storage.getMedicalRecord(userId);
    if (!record) {
      return res.status(404).json({ message: "No medical record found" });
    }
    res.json(record);
  });

  app.put(api.medicalRecords.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.medicalRecords.update.input.parse(req.body);
      const userId = req.user?.claims?.sub;
      const updated = await storage.upsertMedicalRecord(userId, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      throw err;
    }
  });

  // Medications
  app.get(api.medications.list.path, async (req, res) => {
    const meds = await storage.getMedications();
    res.json(meds);
  });

  app.post(api.medications.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.medications.create.input.parse(req.body);
      const med = await storage.createMedication(input);
      res.status(201).json(med);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      throw err;
    }
  });

  // Orders
  app.get(api.orders.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user?.claims?.sub;
    const orders = await storage.getOrdersByPatient(userId);
    res.json(orders);
  });

  app.post(api.orders.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      input.patientId = req.user?.claims?.sub;
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      throw err;
    }
  });

  app.patch(api.orders.updateStatus.path, isAuthenticated, async (req, res) => {
    try {
      const { status } = api.orders.updateStatus.input.parse(req.body);
      const order = await storage.updateOrderStatus(Number(req.params.id), status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      throw err;
    }
  });

  return httpServer;
}
