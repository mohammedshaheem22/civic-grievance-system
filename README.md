# CivicVoice: Public Grievance and Civic Issue Reporting System

Community Project (BCS308P1), VTU. Sahyadri College of Engineering & Management, Mangaluru, 2026-27.

A web application for reporting civic issues (potholes, streetlight failures, drainage and garbage problems) and tracking them until they are resolved.

## Features
- Citizens report complaints with details, category, location and a photo, and receive a unique tracking ID
- Complaint tracking with five stages: Submitted, Verified, Assigned, In Progress, Resolved
- Administrator dashboard to verify complaints, set priority, assign departments and update progress
- Department officials see and update only the complaints assigned to them
- Category-wise, area-wise and status-wise reports with CSV export
- Responsive design for computers and mobile browsers

## Tech Stack
Next.js, React, Tailwind CSS, Supabase (PostgreSQL and storage), deployed on Vercel.

## Run Locally
1. Clone the repository and run `npm install`
2. Create `.env.local` with:
3. Run `npm run dev` and open http://localhost:3000

## Demo Staff Logins
| Role | Username | Password |
|---|---|---|
| Administrator | admin | admin123 |
| Roads official | roads | roads123 |

## SDG Mapping
SDG 11 (Sustainable Cities and Communities) and SDG 16 (Peace, Justice and Strong Institutions).

## Team
Mohammed Shaheem (4SF25CS128), S Chethan Raj (4SF25CS166), Prajwal B S (4SF25CS252)

Guide: Mrs. Aparna Krishnan, Assistant Professor, Department of CSE