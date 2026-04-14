# HealthTrack SA — Cloud-Based Community Health Resource Tracker

A cloud-based web application that connects underserved communities with healthcare resources across South Africa. Built with React, Node.js, Express, MongoDB, and deployed on AWS.

**Live Repository:** https://github.com/bringforthjoy101/GMC-Cloud-Health-Tracker

## Problem

45% of South Africans lack accessible information about nearby healthcare facilities. Static directories decay at 15-20% per year. This system provides a dynamic, community-verified health resource tracker optimized for mobile access.

## Architecture

```
React SPA (S3 + CloudFront CDN)
        │
   REST API (Express.js on EC2 + ALB)
        │
   MongoDB (DocumentDB) + Redis (ElastiCache)
```

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for full diagrams.

## Features

- 🔍 **Search & Filter** — Find resources by type, category, city, free services, insurance
- 📍 **Nearby Search** — Geolocation-based proximity search
- 🗺️ **Interactive Map** — Leaflet map with resource markers
- 👥 **Community Reports** — Users report outdated/incorrect information
- 🛡️ **Role-Based Access** — Admin, coordinator, and viewer roles
- 📊 **Admin Dashboard** — Resource statistics and report management
- ♿ **Accessibility Filters** — Wheelchair access, sign language, public transport
- 🔐 **JWT Authentication** — Secure auth with httpOnly cookies
- 🚀 **CI/CD Pipeline** — GitHub Actions automated testing and deployment

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router 6, Leaflet |
| Backend | Node.js, Express.js |
| Database | MongoDB (DocumentDB) |
| Cache | Redis (ElastiCache) |
| Auth | JWT, bcryptjs |
| CDN | CloudFront + S3 |
| Infrastructure | AWS (EC2, ALB, Auto Scaling) |
| CI/CD | GitHub Actions |
| Monitoring | CloudWatch |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally or connection string

### Server Setup
```bash
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Client Setup
```bash
cd client
npm install
npm start
```

### Run Tests
```bash
# Server tests
npm test

# Lint
npm run lint
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/health | Public | Health check |
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login |
| GET | /api/resources | Public | List resources (with filters) |
| GET | /api/resources/nearby | Public | Find nearby resources |
| GET | /api/resources/stats | Public | Resource statistics |
| GET | /api/resources/:id | Public | Get resource detail |
| POST | /api/resources | Admin/Coordinator | Create resource |
| PATCH | /api/resources/:id | Admin/Coordinator | Update resource |
| DELETE | /api/resources/:id | Admin | Delete resource |
| POST | /api/reports | Authenticated | Submit report |
| GET | /api/reports | Admin/Coordinator | List reports |
| PATCH | /api/reports/:id/resolve | Admin/Coordinator | Resolve report |

## Project Structure

```
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Route pages
│   │   ├── services/        # API client
│   │   ├── hooks/           # Custom React hooks
│   │   └── styles/          # Global CSS
│   └── public/
├── server/                  # Express backend
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth, error handling
│   │   ├── services/        # Business logic
│   │   └── config/          # Configuration
│   └── tests/               # API tests
├── docs/
│   └── ARCHITECTURE.md      # System architecture diagrams
├── .github/workflows/       # CI/CD pipeline
├── REPORT.md                # Professional report (3,200 words)
└── README.md
```

## Deployment

See [REPORT.md](REPORT.md) Section 4 for detailed AWS deployment architecture and cost estimation (~$154/month).

## Author

Emmanuel — GMC Software Engineering Master's Program