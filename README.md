# Remix Demo - Server Compass

> A production-ready Remix application template for self-hosting with [Server Compass](https://servercompass.app/)

This demo showcases how to self host Remix on your own VPS or dedicated server using Server Compass - the modern platform for deploying and managing self-hosted applications.

## Quick Start

### Local Development

```bash
# Clone the repo
git clone https://github.com/kai-builder/servercompass-remix-demo.git
cd servercompass-remix-demo

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Environment Variables

| Variable        | Description                          | Example                                          |
|-----------------|--------------------------------------|--------------------------------------------------|
| `APP_NAME`      | Application display name             | `ServerCompass Remix Demo`                       |
| `API_URL`       | External API endpoint                | `https://api.servercompass.app`                  |
| `ENVIRONMENT`   | Deployment environment               | `production`                                     |
| `VERSION`       | Application version                  | `1.0.0`                                          |
| `DATABASE_URL`  | PostgreSQL connection string         | `postgresql://user:password@localhost:5432/db`   |
| `API_SECRET_KEY`| API authentication secret            | `your-secret-key-here`                           |

Copy `.env.example` to `.env` and fill in your values before running.

## Docker

### Build

```bash
docker build -t servercompass-remix-demo .
```

### Run

```bash
docker run -p 3000:3000 \
  --env-file .env \
  servercompass-remix-demo
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### API Endpoints

| Endpoint       | Description                       |
|----------------|-----------------------------------|
| `/`            | Landing page with env vars grid   |
| `/api/health`  | Health check - returns JSON status |
| `/api/env`     | Returns all env vars as JSON      |

## Deploy to Your VPS

Deploy this Remix application to any VPS in minutes with [Server Compass](https://servercompass.app/) - the modern way to self host Remix applications.

1. Connect your VPS to Server Compass
2. Point Server Compass at this repository
3. Set your environment variables in the Server Compass dashboard
4. Deploy - Server Compass handles Docker build, networking, and SSL

No manual SSH, no nginx config files, no guessing.

## Deployed with Server Compass

[Server Compass](https://servercompass.app/) makes it easy to install Remix, deploy Remix to VPS, and manage your self-hosted Remix applications from a single dashboard.

- One-click deploy Remix to VPS
- Automatic SSL via Let's Encrypt
- Environment variable management
- Container health monitoring
- Zero-downtime deployments

## Keywords

self host remix, deploy remix to vps, install remix, remix docker deployment, remix self-hosted, remix vps hosting, self-hosted remix app, remix server deployment
