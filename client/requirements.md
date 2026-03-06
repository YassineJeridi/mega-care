## Packages
framer-motion | Page transitions, beautiful card entry animations
date-fns | Date formatting for appointments and medical records
zustand | Global state management for the pharmacy shopping cart
lucide-react | High-quality icons for the medical platform

## Notes
- Roles are strictly: 'patient', 'doctor', 'pharmacist', 'admin'
- All dates are sent as ISO strings and handled with date-fns
- API returns 401 for unauthenticated users, handled by useAuth hook
- Wouter handles client-side routing
