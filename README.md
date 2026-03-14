# NeoConnect 

## Overview
NeoConnect is a full-stack staff feedback and complaint management platform. It is designed to improve transparency, streamline case management, and foster a safer, more connected workplace environment.

## Use Case
Organizations use NeoConnect to:
- **Empower Staff**: Provide a secure, optionally anonymous channel for employees to report safety concerns, share feedback, or raise complaints.
- **Enable Management**: Give HR and operations teams a centralized dashboard to track, manage, and resolve active cases efficiently.
- **Ensure Transparency**: Offer a public hub where staff can view aggregated metrics, quarterly digests, and the impact of their feedback.

## Tech Stack
- **Frontend**: Next.js 14, React, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)

## Recommended Setup

1. **Environment Variables**
   Copy `.env.example` to `.env` in the root and fill in the values:
   ```bash
   cp .env.example .env
   ```

2. **Install Dependencies**
   Open two terminals, one for `frontend` and one for `backend`.

   **Backend:**
   ```bash
   cd backend
   npm install
   ```

   **Frontend:**
   ```bash
   cd frontend
   npm install
   ```

3. **Running Locally**
   
   **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```

   **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the frontend in the browser.
