# Public Expenditure Transparency & Anti-Corruption System (PETACS) - Backend Prototype

RESTful backend service built with NestJS, TypeORM, and MySQL for tracking Philippine government infrastructure budgets, vendor disbursements, geo-tagged delivery evidence, and crowdsourced anomaly reports.

## Tech Stack
- Framework: NestJS (Node.js / TypeScript)
- ORM: TypeORM
- Database: MySQL
- Authentication & Security: JWT, bcrypt password hashing, Role-Based Access Control (RolesGuard), class-validator

## Core Modules & API Base Path (/api/v1)
1. Auth (/auth) - User registration, login (JWT issuance), and authenticated profile retrieval.
2. Users (/users) - Account directory and Ombudsman role assignment.
3. Vendors (/vendors) - Accredited government contractor registry and compliance tracking.
4. Projects (/projects) - Public infrastructure project budget and GPS tracking.
5. Disbursements (/disbursements) - Tranche release tracking linked to projects and active vendors.
6. Delivery Evidence (/delivery-evidence) - Geo-tagged receipts and milestone verification uploads.
7. Anomaly Reports (/anomaly-reports) - Citizen whistleblower reporting and COA/Ombudsman investigation status tracking.

## Local Setup & Running the Server

1. Install dependencies:
   npm install

2. Configure environment variables:
   cp .env.example .env

3. Create the MySQL database:
   CREATE DATABASE petacs_db;

4. Start the development server:
   npm run start:dev

The API runs at http://localhost:3000/api/v1.
