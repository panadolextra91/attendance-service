# Attendance Checking System

A comprehensive Attendance Checking System built with a microservices architecture, featuring a Next.js frontend and multiple backend services.

## Project Structure

The project is organized as a monorepo using npm workspaces:

- `apps/web`: Next.js frontend application (Port 8080)
- `apps/api-gateway`: NestJS API Gateway (Port 3000)
- `apps/auth-service`: Authentication microservice
- `apps/attendance-service`: Attendance tracking microservice
- `apps/course-service`: Course management microservice
- `apps/reporting-service`: Reporting and analytics microservice
- `apps/shared`: Shared utilities and types

## Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)
- [npm](https://www.npmjs.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd attendance-checking-server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Each service in `apps/` may require its own `.env` file. Refer to the specific service directories for more details. For local development with Docker, the basic configuration is already handled in `docker-compose.yml`.

### 4. Running the Project

The easiest way to run the entire system is using Docker Compose:

```bash
# Start all services (Database, Redis, Backend Services, and Frontend)
npm run dev
```

Alternatively, you can run services individually for development. For example, to run the web frontend:

```bash
npm run web
```

## API Documentation

- **API Gateway**: `http://localhost:3000`
- **Frontend Dashboard**: `http://localhost:8080`

## Development Scripts

- `npm run dev`: Starts the entire stack using Docker Compose.
- `npm run web`: Starts the frontend application in development mode.
- `npm run build`: Build processes for each package (to be configured).
- `npm run test`: Run tests across all packages (to be configured).

## License

[MIT](LICENSE)
