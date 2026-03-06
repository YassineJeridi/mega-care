## 🏥 MegaCare — Digital Health Platform for Tunisia

### Developer Technical Specification (Simplified Version)


***

### 📋 Project Purpose

**MegaCare** is a web-based telemedicine and e-pharmacy platform designed specifically for the Tunisian healthcare market. It bridges the gap between patients seeking medical consultations and access to medications, while providing healthcare professionals with digital tools to manage their practices efficiently.

***

### 💻 Technology Stack (MERN)

| Layer | Technology | Purpose |
| :-- | :-- | :-- |
| **Frontend** | React.js | Single-page web application with responsive design (mobile/tablet/desktop) |
| **Backend** | Node.js + Express.js | RESTful API server handling business logic |
| **Database** | MongoDB | NoSQL database for flexible schema management |
| **Authentication** | JWT (JSON Web Tokens) | Stateless authentication with refresh tokens |
| **File Storage** | AWS S3 or Cloudinary | Medical documents and prescription images |
| **Payments** | Online Payment Gateway | Integration with local payment provider (TBD) |
| **Notifications** | Twilio/InfoBip (SMS) + SendGrid (Email) | Automated alerts and confirmations |
| **Video Meetings** | Google Meet API | Automated meeting link generation for consultations |


***

### 👥 User Roles \& Access Control

#### 1️⃣ **Patient**

**Capabilities:**

- Register and create personal account with phone verification (SMS OTP)
- Search for doctors by specialty, location, availability, and ratings
- Book appointments and receive confirmation emails/SMS
- Access Digital Medical Record (DMP) to view/update medical history
- Join video consultations via auto-generated Google Meet links
- Receive digital prescriptions from doctors
- Browse pharmacy catalog and place medication orders
- Upload prescription images for verification
- Make payments online or choose cash on delivery
- Track order status (Pending → Confirmed → Preparing → Ready → Delivered)
- Leave reviews and ratings for doctors and pharmacies


#### 2️⃣ **Doctor**

**Capabilities:**

- Register with professional credentials (medical license upload required)
- Wait for admin approval before account activation
- Configure working schedule (availability slots, break times, blocked dates)
- Set consultation fees and payment methods
- View incoming appointment requests and confirm/reject them
- Access patient Digital Medical Record (DMP) if patient grants permission
- Conduct video consultations via Google Meet (link auto-generated)
- Write digital prescriptions with medication names, dosages, and instructions
- Generate consultation reports and recommendations
- View earnings dashboard and appointment history
- Manage patient reviews and respond to feedback


#### 3️⃣ **Pharmacist**

**Capabilities:**

- Register pharmacy with business license documentation
- Wait for admin approval before account activation
- Manage medication inventory (add/edit/delete products, prices, stock levels)
- Receive medication orders from patients
- Validate uploaded prescriptions for prescription-only medications
- Update order status through workflow (Preparing → Ready → Delivered)
- Communicate with patients via in-app messaging for order clarifications
- View sales reports and revenue analytics
- Set delivery zones and minimum order amounts
- Manage pharmacy operating hours


#### 4️⃣ **Admin**

**Capabilities:**

- Review and approve/reject doctor and pharmacist registrations
- Verify uploaded professional documents (licenses, diplomas)
- Monitor all platform transactions and activities
- Handle user reports and disputes
- Suspend or ban accounts for policy violations
- View platform analytics (total users, appointments, orders, revenue)
- Manage system configurations (commission rates, service fees)
- Send platform-wide announcements

***

### 🧩 Core Modules — Detailed Breakdown

#### **Module 1: Authentication \& User Management**

**Features:**

- User registration with email/phone + password
- SMS OTP verification for phone number confirmation
- JWT-based login with access token (15min) and refresh token (7 days)
- Role-Based Access Control (RBAC) middleware
- Password reset via email link + SMS OTP
- Profile management (photo upload, personal info updates)
- Document upload system for professional verification (doctors/pharmacists)
- Admin approval workflow with email notifications

**Database Collections:**

- `users` (id, email, phone, password_hash, role, is_verified, is_active)
- `doctor_profiles` (user_id, specialty, license_number, consultation_fee, bio, location)
- `pharmacist_profiles` (user_id, pharmacy_name, license_number, address, delivery_zones)

***

#### **Module 2: Appointment Booking System**

**Features:**

- Doctor availability configuration (recurring weekly schedules)
- Time slot generation (e.g., 30-minute intervals from 9 AM - 5 PM)
- Real-time slot availability checking (prevents double-booking)
- Patient appointment request with reason for consultation
- Doctor confirmation workflow (approve/reject requests)
- Automated reminder notifications:
    - 24 hours before appointment (Email + SMS)
    - 1 hour before appointment (SMS)
- Appointment cancellation with refund policy logic
- Appointment rescheduling
- No-show tracking and penalty system

**Database Collections:**

- `appointments` (id, patient_id, doctor_id, scheduled_at, status, type, reason, payment_id, meet_link)
- `doctor_availability` (doctor_id, day_of_week, start_time, end_time, slot_duration)
- `unavailability` (doctor_id, start_date, end_date, reason) — for vacation/sick days

***

#### **Module 3: Video Consultation (Google Meet Integration)**

**Features:**

- **No custom WebRTC implementation** — using Google Meet API instead
- Automatic Google Meet link generation upon appointment confirmation
- Meet link embedded in appointment details page
- Both patient and doctor receive the link via email/SMS
- Consultation status tracking (Scheduled → In Progress → Completed)
- Post-consultation actions:
    - Doctor writes consultation summary
    - Doctor issues digital prescription
    - Patient rates the consultation (1-5 stars + written review)

**Technical Implementation:**

- Use Google Calendar API or Google Meet API to generate unique meeting links
- Store `meet_link` in appointment document
- Display "Join Consultation" button that opens Google Meet in new tab
- Timer countdown display before appointment start time

***

#### **Module 4: Digital Medical Record (DMP)**

**Features:**

- Patient-owned medical history repository
- Information categories:
    - Personal info (blood type, height, weight, allergies)
    - Chronic conditions and ongoing treatments
    - Past surgeries and hospitalizations
    - Family medical history
    - Current medications
- Document upload (lab results, X-rays, scans, reports) stored on S3/Cloudinary
- Granular access control:
    - Patient can grant/revoke doctor access to DMP
    - Doctor can only view DMP with patient permission
    - Access audit log (who viewed DMP and when)
- Doctor can add consultation notes to patient DMP (if granted write access)
- Export DMP as PDF for patient download

**Database Collections:**

- `medical_records` (patient_id, blood_type, allergies, chronic_conditions, medications)
- `medical_documents` (patient_id, type, title, file_url, uploaded_by, uploaded_at)
- `dmp_access` (patient_id, doctor_id, access_level, granted_at, expires_at)

***

#### **Module 5: E-Pharmacy System (Simplified, No Live Tracking)**

**Features:**

**A. Product Catalog Management (Pharmacist)**

- CRUD operations for medications (name, price, stock, description, image)
- Categorization (Antibiotics, Pain Relief, Vitamins, etc.)
- Mark medications as "Prescription Required" or "Over-the-Counter (OTC)"
- Stock level management with low-stock alerts
- Bulk import via CSV (optional enhancement)

**B. Patient Ordering Flow**

1. Patient browses medication catalog or searches by name
2. Add items to shopping cart
3. If prescription-required items in cart → must upload prescription image
4. Enter delivery address (saved addresses + new address option)
5. Choose payment method (Online Payment or Cash on Delivery)
6. Place order → generates order ID

**C. Order Management (Pharmacist)**

- View incoming orders dashboard
- For prescription orders:
    - Validate uploaded prescription (check authenticity, expiry, dosage)
    - Approve or reject order (with rejection reason)
- Update order status manually:
    - `Pending` → `Confirmed` → `Preparing` → `Ready` → `Delivered`
- Mark order as delivered (optionally upload delivery photo)
- Handle order cancellations and refunds

**D. Order Tracking (Patient)**

- View order status in patient dashboard
- Receive SMS/Email notifications on status changes:
    - Order confirmed
    - Prescription validated
    - Order ready for pickup/delivery
    - Order delivered
- **NO real-time GPS tracking** — just discrete status updates

**E. Payment Integration**

- **Online Payment**: Integration with local payment gateway (provider to be determined)
- **Cash on Delivery**: Payment collected by pharmacist/delivery person
- Payment status: Pending → Paid → Refunded
- Automatic refund processing for cancelled orders

**Database Collections:**

- `medications` (id, pharmacy_id, name, category, price, stock, requires_prescription, image_url)
- `pharmacy_orders` (id, patient_id, pharmacy_id, items[], total_amount, delivery_address, status, prescription_url, payment_id)
- `payments` (id, user_id, order_id, amount, method, status, gateway_reference)

***

#### **Module 6: Notifications System**

**Automated Triggers:**

- Account verification (SMS OTP)
- Doctor/pharmacist account approved (Email + SMS)
- Appointment confirmed (Email + SMS with Google Meet link)
- Appointment reminder 24h before (Email + SMS)
- Appointment reminder 1h before (SMS)
- Prescription issued (Email with PDF attachment)
- Order placed (Email + SMS)
- Prescription validated/rejected (Email + SMS)
- Order status updates (SMS)
- Payment confirmation (Email)
- Payment refund processed (Email + SMS)

**Technical Stack:**

- **SMS**: Twilio API or InfoBip (Tunisia supports both)
- **Email**: SendGrid (transactional templates)
- **In-App Notifications**: MongoDB collection with read/unread status

**Database Collections:**

- `notifications` (user_id, type, title, body, is_read, created_at)

***

#### **Module 7: Admin Dashboard**

**Features:**

- **User Management Panel**:
    - List all users with filters (role, status, registration date)
    - View user details and activity history
    - Activate/suspend/ban accounts
- **Professional Verification Queue**:
    - List pending doctor/pharmacist applications
    - View uploaded documents (license, diploma)
    - Approve or reject with feedback
- **Platform Analytics**:
    - Total users by role (Patients, Doctors, Pharmacists)
    - Total appointments (Today, This Week, This Month)
    - Total orders and revenue
    - Active consultations
    - Average ratings per doctor
- **Reports \& Exports**:
    - Generate CSV/Excel reports
    - Revenue breakdown by doctor/pharmacy
- **System Configuration**:
    - Set platform commission percentage
    - Configure email/SMS templates
    - Manage featured doctors/pharmacies

***

### 🚫 Explicit Exclusions (Out of Scope)

| Feature | Status | Reason |
| :-- | :-- | :-- |
| **Mobile App (iOS/Android)** | ❌ Excluded | Web-only responsive design |
| **Custom Video Engine (Agora.io, WebRTC)** | ❌ Excluded | Using Google Meet API instead |
| **Real-Time Delivery Tracking (GPS)** | ❌ Excluded | Manual status updates only |
| **Live Chat Support** | ❌ Excluded | Email/phone support only |
| **Multi-Language Support** | ❌ Excluded | French only (Arabic as future enhancement) |
| **Insurance Integration (CNAM)** | ❌ Excluded | Future enhancement |
| **AI Symptom Checker** | ❌ Excluded | Future enhancement |


***

### 📊 API Endpoints Summary (RESTful)

**Authentication (Public)**

- `POST /api/auth/register` — User registration
- `POST /api/auth/login` — User login
- `POST /api/auth/verify-otp` — Phone verification
- `POST /api/auth/refresh-token` — Renew access token
- `POST /api/auth/forgot-password` — Password reset request
- `POST /api/auth/reset-password` — Confirm password reset

**Users (Protected)**

- `GET /api/users/me` — Get current user profile
- `PUT /api/users/me` — Update profile
- `POST /api/users/me/photo` — Upload profile photo
- `DELETE /api/users/me` — Delete account

**Doctors (Public + Protected)**

- `GET /api/doctors` — Search doctors (public)
- `GET /api/doctors/:id` — Get doctor profile (public)
- `PUT /api/doctors/profile` — Update doctor profile (doctor role)
- `POST /api/doctors/availability` — Set availability (doctor role)
- `GET /api/doctors/appointments` — List doctor appointments (doctor role)

**Appointments (Protected)**

- `POST /api/appointments` — Book appointment (patient role)
- `GET /api/appointments` — List my appointments
- `GET /api/appointments/:id` — Get appointment details
- `PATCH /api/appointments/:id/confirm` — Confirm appointment (doctor role)
- `PATCH /api/appointments/:id/cancel` — Cancel appointment
- `POST /api/appointments/:id/review` — Rate consultation (patient role)

**Medical Records (Protected)**

- `GET /api/medical-records/mine` — Get my DMP (patient role)
- `PUT /api/medical-records/mine` — Update DMP (patient role)
- `POST /api/medical-records/share` — Share DMP with doctor (patient role)
- `GET /api/medical-records/patient/:id` — View patient DMP (doctor role, if access granted)
- `POST /api/medical-records/documents` — Upload document

**Prescriptions (Protected)**

- `POST /api/prescriptions` — Issue prescription (doctor role)
- `GET /api/prescriptions/:id` — Get prescription details
- `GET /api/prescriptions/mine` — List my prescriptions (patient role)

**Pharmacy (Public + Protected)**

- `GET /api/medications` — Browse medications (public)
- `GET /api/medications/:id` — Get medication details (public)
- `POST /api/medications` — Add medication (pharmacist role)
- `PUT /api/medications/:id` — Update medication (pharmacist role)
- `DELETE /api/medications/:id` — Delete medication (pharmacist role)

**Orders (Protected)**

- `POST /api/orders` — Place order (patient role)
- `GET /api/orders` — List my orders (patient role)
- `GET /api/orders/:id` — Get order details
- `PATCH /api/orders/:id/status` — Update order status (pharmacist role)
- `POST /api/orders/:id/validate-prescription` — Validate prescription (pharmacist role)

**Payments (Protected)**

- `POST /api/payments/create` — Initialize payment
- `POST /api/payments/verify` — Verify payment status
- `POST /api/payments/refund` — Process refund

**Admin (Admin Role Only)**

- `GET /api/admin/users` — List all users
- `GET /api/admin/pending-verifications` — List pending professional accounts
- `PATCH /api/admin/verify/:userId` — Approve/reject professional account
- `GET /api/admin/analytics` — Get platform statistics
- `PATCH /api/admin/users/:id/status` — Suspend/activate user

***

### 🔒 Security Requirements

| Security Measure | Implementation |
| :-- | :-- |
| **Password Security** | Bcrypt hashing (cost factor 12) |
| **API Authentication** | JWT Bearer tokens in Authorization header |
| **Rate Limiting** | Express Rate Limit (100 req/15min per IP) |
| **Input Validation** | Joi or Express-validator on all endpoints |
| **CORS Configuration** | Whitelist frontend domain only |
| **File Upload Security** | Validate file types, size limits (max 10MB), virus scanning |
| **SQL Injection Prevention** | N/A (using MongoDB with Mongoose ODM) |
| **XSS Prevention** | Sanitize user inputs, CSP headers |
| **HTTPS Enforcement** | SSL certificate (Let's Encrypt via Hostinger) |
| **Sensitive Data Encryption** | Encrypt medical documents at rest (S3 SSE-AES256) |
| **GDPR/INPDP Compliance** | Data deletion endpoints, consent tracking |


***

### 📱 Frontend Pages/Views

**Public Pages:**

- Home / Landing page
- About Us
- Contact
- Doctor search/directory
- Doctor profile page
- Login / Register
- Forgot Password

**Patient Dashboard:**

- Dashboard overview
- My appointments
- Book new appointment
- My medical record (DMP)
- My prescriptions
- Pharmacy catalog
- Shopping cart
- Order history
- Profile settings

**Doctor Dashboard:**

- Dashboard overview
- My appointments
- My schedule / availability
- Patient consultations
- Issue prescription
- My earnings
- Reviews \& ratings
- Profile settings

**Pharmacist Dashboard:**

- Dashboard overview
- Medication inventory
- Incoming orders
- Prescription validation queue
- Order management
- Sales analytics
- Profile settings

**Admin Dashboard:**

- Platform statistics
- User management
- Pending verifications
- Reports \& analytics
- System configuration

***

### ⏱️ Development Timeline (2 Months)

| Week | Focus | Deliverables |
| :-- | :-- | :-- |
| **Week 1-2** | Backend Foundation | MongoDB schema design, Auth module, User CRUD, Role-based middleware |
| **Week 3-4** | Core Features | Appointment system, Doctor availability, Google Meet integration |
| **Week 5-6** | Medical \& Pharmacy | DMP module, Prescription system, Pharmacy catalog, Order workflow |
| **Week 7** | Payments \& Notifications | Payment gateway integration (TBD), SMS/Email alerts, Admin dashboard |
| **Week 8** | Testing \& Deployment | Bug fixes, security audit, deployment to Hostinger VPS, documentation |


***

### 💰 Budget Summary

| Item | Cost (TND) |
| :-- | :-- |
| Development (2 months) | 2,000 - 3,000 |
| Hostinger VPS KVM 8 + Backups (monthly) | ~121 |
| External Services (SMS, Email, Storage) | ~870/month |
| Domain (.tn) | ~150 (one-time) |
| **Total Development Cost** | **2,150 - 3,150 TND** |
| **Monthly Operational Cost** | **~991 TND** |


***

This specification provides a complete blueprint for building MegaCare as a streamlined, production-ready telemedicine platform focused on core functionality without over-engineering.

