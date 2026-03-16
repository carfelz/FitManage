# FitManage MVP - Fitness Member Management

FitManage is a modern member management system for fitness businesses. It allows staff to register members, assign membership plans, and track check-ins.

## Features

- **Member Management**: Create, search, and view detailed profiles.
- **Membership Plans**: Seeded plans (Basic, Standard, Premium) can be assigned to members.
- **Check-ins**: Record visits for members with active memberships.
- **Business Logic**: Enforces "one active membership" and "active membership to check in" rules.
- **Swagger Documentation**: Interactive API documentation.

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, Prisma (Postgres)
- **Frontend**: React, TypeScript, Vite, Zustand, Lucide React
- **Infrastructure**: Docker, Docker Compose

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

### Running the Application

1. Clone the repository.
2. Run the following command from the root directory:
   ```bash
   docker-compose up --build
   ```
3. The application will be available at:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:3000](http://localhost:3000)
   - **Swagger Docs**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### Local Development (Manual)

#### Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

#### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API Documentation
The API is documented using Swagger. Once the backend is running, visit `/api-docs` to explore the endpoints.
