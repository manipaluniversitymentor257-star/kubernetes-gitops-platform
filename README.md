# IncidentOps — Containerized Incident Management Platform

A containerized incident management application built to demonstrate modern DevOps practices, including Docker, Kubernetes, GitHub Actions, container security scanning, and GitOps-based deployment using Argo CD.

## Overview

IncidentOps is a web-based incident management application with a frontend, backend API, and MySQL database.

The project demonstrates how a multi-tier application can be containerized, deployed on Kubernetes, continuously integrated through GitHub Actions, and continuously delivered using Argo CD.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Vite, JavaScript, Nginx |
| Backend | Node.js |
| Database | MySQL 8.4 |
| Containerization | Docker, Docker Compose |
| Orchestration | Kubernetes |
| CI/CD | GitHub Actions |
| Container Registry | GitHub Container Registry (GHCR) |
| Security | Trivy |
| GitOps | Argo CD |
| Local Environment | Docker Desktop Kubernetes |

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Build Docker Images]
    D --> E[Trivy Security Scanning]
    E --> F[GitHub Container Registry]
    C --> G[Update Kubernetes Manifests]
    G --> B
    B --> H[Argo CD]
    H --> I[Kubernetes Cluster]

    I --> J[Frontend Deployment]
    I --> K[Backend Deployment]
    I --> L[MySQL StatefulSet]

    J --> K
    K --> L
    L --> M[Persistent Volume]
```

## Application Components

- **Frontend:** Web interface served through Nginx.
- **Backend:** Node.js API responsible for application operations.
- **Database:** MySQL database for persistent incident records.
- **Kubernetes:** Runs and manages application workloads.
- **Argo CD:** Synchronizes Kubernetes resources with the Git repository.

## Project Structure

```text
kubernetes-gitops-platform/
│
├── backend/
│   └── Node.js application
│
├── frontend/
│   ├── Dockerfile.k8s
│   └── nginx.k8s.conf
│
├── k8s/
│   ├── backend/
│   │   └── backend.yaml
│   ├── frontend/
│   │   └── frontend.yaml
│   └── mysql/
│       └── mysql.yaml
│
├── .github/
│   └── workflows/
│       └── incidentops-ci-cd.yml
│
├── docker-compose.yml
└── README.md
```

## Docker Deployment

Build and start the application using Docker Compose:

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker ps
```

View application logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

## Kubernetes Deployment

Create the application namespace:

```bash
kubectl create namespace incidentops
```

Create the database Secret using your local environment file:

```bash
kubectl create secret generic incidentops-db-secret \
  --from-env-file=.env \
  -n incidentops
```

Apply the Kubernetes manifests:

```bash
kubectl apply -f k8s/mysql/mysql.yaml
kubectl apply -f k8s/backend/backend.yaml
kubectl apply -f k8s/frontend/frontend.yaml
```

Check deployments and pods:

```bash
kubectl get deployments -n incidentops
kubectl get pods -n incidentops
kubectl get services -n incidentops
kubectl get pvc -n incidentops
```

Access the frontend locally through port forwarding:

```bash
kubectl port-forward svc/frontend 8082:80 -n incidentops
```

Open:

```text
http://localhost:8082
```

## CI/CD Pipeline

GitHub Actions automates the application delivery workflow.

The pipeline includes:

1. Checkout application source code.
2. Build backend and frontend Docker images.
3. Tag images using the Git commit SHA.
4. Authenticate with GitHub Container Registry.
5. Push container images to GHCR.
6. Scan images for vulnerabilities using Trivy.
7. Update Kubernetes image references.
8. Commit and push updated Kubernetes manifests to GitHub.

## Container Security

Trivy is integrated into the CI/CD pipeline to scan container images for vulnerabilities.

The configured scan checks:

- Operating-system packages.
- Application libraries.
- High-severity vulnerabilities.
- Critical-severity vulnerabilities.

## GitOps with Argo CD

Argo CD continuously monitors the GitHub repository and synchronizes the Kubernetes manifests with the cluster.

The IncidentOps application uses:

- Automatic synchronization.
- Self-healing.
- Git-based desired state management.

This allows Kubernetes deployments to stay aligned with the configuration stored in Git.

## Database Persistence

MySQL runs as a Kubernetes StatefulSet with persistent storage.

The database uses:

- Kubernetes Secrets for database credentials.
- PersistentVolumeClaims for persistent data.
- A dedicated MySQL Service for internal communication.

**Security note:** Never commit `.env` files, database passwords, Kubernetes Secret values, or database backups to GitHub.

## Current Deployment Status

| Component | Configuration |
|---|---|
| Backend | 2 replicas |
| Frontend | 2 replicas |
| MySQL | 1 StatefulSet replica |
| Storage | PersistentVolumeClaim |
| Container Registry | GHCR |
| Security Scanning | Trivy |
| GitOps | Argo CD |
| Application Sync | Synced |
| Application Health | Healthy |

## Key DevOps Skills Demonstrated

- Multi-container application architecture.
- Docker image creation and management.
- Kubernetes Deployments, Services and StatefulSets.
- Kubernetes Secrets and persistent storage.
- Automated CI/CD with GitHub Actions.
- Container image vulnerability scanning.
- GitHub Container Registry integration.
- GitOps deployment with Argo CD.
- Automated synchronization and self-healing.
- Database backup and restoration.

## Future Improvements

- Deploy the application to Amazon EKS.
- Integrate Prometheus and Grafana monitoring.
- Implement Helm charts.
- Add centralized logging.
- Configure ingress and TLS.
- Introduce automated application testing.

---

**Project:** IncidentOps  
**Repository:** [kubernetes-gitops-platform](https://github.com/manipaluniversitymentor257-star/kubernetes-gitops-platform)