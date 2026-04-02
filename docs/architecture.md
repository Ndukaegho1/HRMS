# HRCS Architecture (MVP)

## Services

- `api-gateway`: request routing + Socket.io entrypoint
- `auth-service`: login, register, forgot/reset password, JWT
- `user-service`: staff users (admin/doctor/nurse)
- `patient-service`: patient records + append-only visits
- `consultation-service`: consultation lifecycle + notes
- `queue-service`: patient queue assignment/status
- `prescription-service`: medications and consultation prescriptions
- `file-service`: patient file metadata + Cloudinary config
- `notification-service`: event notifications and read state

## Shared Package

`shared/` contains cross-service constants, data types, middleware helpers, and utility functions.

## Frontend

React + Vite + TypeScript + Tailwind with role-based routes:

- Admin dashboard module
- Doctor dashboard module
- Nurse dashboard module
- Auth pages and protected routing

## Core Data Rule

Patient visit history is append-only. New consultations generate new visit entries and do not overwrite historical visits.

