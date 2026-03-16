# Solution Architecture Diagram

This diagram illustrates the current application architecture and the target deployment strategy on AWS.

## Note
- use https://mermaid.live/ to view the diagram (copy and paste the code block below).

```mermaid
graph TD
    subgraph "Current Local Architecture (Development/Docker)"
        UI_Local["Vite + React Frontend"]
        API_Local["Express API (Node.js)"]
        DB_Local[("PostgreSQL (Prisma)")]
        
        UI_Local -- "HTTPS / JSON" --> API_Local
        API_Local -- "SQL / Prisma" --> DB_Local
    end

    subgraph "Target AWS Deployment Architecture"
        CF[("AWS CloudFront (CDN)")]
        S3[("AWS S3 (Static Hosting)")]
        ALB["Application Load Balancer"]
        ECS["AWS ECS / Fargate (API Containers)"]
        RDS[("AWS RDS (Managed PostgreSQL)")]
        
        User((User Browser))
        
        User -- "HTTPS" --> CF
        CF -- "Get Assets" --> S3
        User -- "API Requests" --> ALB
        ALB -- "Route Traffic" --> ECS
        ECS -- "Prisma / SQL" --> RDS
    end

    %% Data Flow Styling
    style UI_Local fill:#4f46e5,color:#fff
    style API_Local fill:#4f46e5,color:#fff
    style DB_Local fill:#1e293b,color:#fff
    
    style CF fill:#f59e0b,color:#000
    style S3 fill:#f59e0b,color:#000
    style ECS fill:#3b82f6,color:#fff
    style RDS fill:#1e293b,color:#fff
    style ALB fill:#3b82f6,color:#fff
```

## Architecture Overview

### Current Data Flow
1.  **Frontend**: Built with **Vite** and **React**, managed via **Zustand** for state and **Axios** for API communication and styled with **Tailwind CSS**.
2.  **Backend**: An **Express.js** server acting as a REST API, using **Prisma ORM** for type-safe database interactions and **Zod** for schema validation.
3.  **Database**: A relational **PostgreSQL** instance for persistent data storage.

### AWS Target Deployment
-   **Static Hosting**: The React application is built into static assets, hosted in **Amazon S3**, and distributed globally via **Amazon CloudFront** for low latency and high availability.
-   **Compute Layer**: The Express API is containerized and deployed on **Amazon ECS (Fargate)**, managed by an Application Load Balancer (ALB) for scaling and SSL termination.
-   **Data Storage**: A managed **Amazon RDS for PostgreSQL** instance provides automated backups, scaling, and high availability for the relational data.
-   **Alternative (Serverless and most preferred)**: For lower throughput, the API can be deployed using **AWS Lambda** via a serverless adapter.
