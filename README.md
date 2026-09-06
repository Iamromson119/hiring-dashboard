# Hiring & Recruitment Management System (Full Stack)

A SaaS-style hiring dashboard that allows HR teams to manage candidates across different hiring stages.

## Features
- Add new candidates
- Assign job roles
- Track candidates through stages: Applied, Interview, Offer, Hired, Rejected
- Click-to-move Kanban style board
- Data stored in MongoDB

## Tech Stack
- Frontend: React (Vite)
- Backend: Node.js, Express
- Database: MongoDB

## How to Run Locally

Make sure MongoDB is running locally on the default port (27017).

### 1. Start Backend
```bash
npm install
node server.js
```
Server runs on http://localhost:5000

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Opens on http://localhost:5173
