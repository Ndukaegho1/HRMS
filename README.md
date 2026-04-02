# Hospital Remote Consultation System (HRCS)

HRCS is a microservice-based web application that allows hospitals to conduct remote consultations while preserving complete patient records and operational control.

## Tech Stack

- Frontend: React + Vite + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript (microservices)
- Database: MongoDB + Mongoose
- Realtime: Socket.io
- Video: Agora or Twilio (to be integrated)
- Storage: Cloudinary
- Containerization: Docker + Docker Compose

## Monorepo Layout

```txt
frontend/
services/
shared/
infrastructure/
docs/
```

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Build all packages:

```bash
npm run build
```

3. Start services in development mode:

```bash
npm run dev
```

4. Run with Docker Compose:

```bash
docker-compose up --build
```

## Service Ports

- API Gateway: `4000`
- Auth Service: `4001`
- User Service: `4002`
- Patient Service: `4003`
- Consultation Service: `4004`
- Queue Service: `4005`
- Prescription Service: `4006`
- File Service: `4007`
- Notification Service: `4008`

## Frontend

- Local dev server: `http://localhost:5173`
- API base (via gateway): `http://localhost:4000/api/v1`

## MVP Scope

- Authentication + role-based access
- Admin/Nurse/Doctor dashboards
- Patient registration + queue + consultation lifecycle
- Realtime updates via Socket.io
- Visit and prescription records (append-only visit history)
- File upload + storage integration
