import { z } from 'zod';
import { 
  insertAppointmentSchema, 
  insertMedicalRecordSchema, 
  insertMedicationSchema, 
  insertOrderSchema,
  appointments,
  medicalRecords,
  medications,
  orders,
  users,
  doctorProfiles,
  pharmacistProfiles,
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

// Joined types for responses
const DoctorWithUser = z.object({
  id: z.number(),
  userId: z.string(),
  specialty: z.string(),
  licenseNumber: z.string(),
  consultationFee: z.number(),
  bio: z.string().nullable(),
  location: z.string().nullable(),
  user: z.custom<typeof users.$inferSelect>()
});

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/login' as const,
      input: z.any(),
      responses: {
        200: z.any(),
        401: z.any(),
      },
    },
    register: {
      method: 'POST' as const,
      path: '/api/register' as const,
      input: z.any(),
      responses: {
        201: z.any(),
        400: z.any(),
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout' as const,
      responses: {
        200: z.void(),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/me' as const,
      responses: {
        200: z.any(),
        401: z.any(),
      },
    },
  },
  doctors: {
    list: {
      method: 'GET' as const,
      path: '/api/doctors' as const,
      responses: {
        200: z.array(DoctorWithUser),
      },
    },
  },
  appointments: {
    list: {
      method: 'GET' as const,
      path: '/api/appointments' as const,
      responses: {
        200: z.array(z.custom<typeof appointments.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/appointments' as const,
      input: insertAppointmentSchema,
      responses: {
        201: z.custom<typeof appointments.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    updateStatus: {
      method: 'PATCH' as const,
      path: '/api/appointments/:id/status' as const,
      input: z.object({ status: z.string() }),
      responses: {
        200: z.custom<typeof appointments.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  medicalRecords: {
    get: {
      method: 'GET' as const,
      path: '/api/medical-records/mine' as const,
      responses: {
        200: z.custom<typeof medicalRecords.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/medical-records/mine' as const,
      input: insertMedicalRecordSchema.partial(),
      responses: {
        200: z.custom<typeof medicalRecords.$inferSelect>(),
      },
    }
  },
  medications: {
    list: {
      method: 'GET' as const,
      path: '/api/medications' as const,
      responses: {
        200: z.array(z.custom<typeof medications.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/medications' as const,
      input: insertMedicationSchema,
      responses: {
        201: z.custom<typeof medications.$inferSelect>(),
      },
    }
  },
  orders: {
    list: {
      method: 'GET' as const,
      path: '/api/orders' as const,
      responses: {
        200: z.array(z.custom<typeof orders.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/orders' as const,
      input: insertOrderSchema,
      responses: {
        201: z.custom<typeof orders.$inferSelect>(),
      },
    },
    updateStatus: {
      method: 'PATCH' as const,
      path: '/api/orders/:id/status' as const,
      input: z.object({ status: z.string() }),
      responses: {
        200: z.custom<typeof orders.$inferSelect>(),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
