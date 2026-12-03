# Backend & Full-Stack Architecture Context (Synchronous Operations Dashboard)

Saved on: 2026-12-01
Purpose: This dashboard will be used by a company to monitor **all internal operations** in real time.

## Core Requirements for Backend (To Implement Later Today)
1. **Multi-User & Role-Based Access Control (RBAC)**:
   - Admin / Boss view (full monitoring, approvals, budget & performance visibility, audit logs)
   - Team Lead / Manager view (task assignment, reel/post approvals, attendance oversight)
   - Employee / Intern view (own tasks, check-in/check-out, leave requests, task chat)
   - Authentication (JWT / session auth + password hashing)

2. **Database Schema (PostgreSQL / SQLite via Prisma or Drizzle, or Supabase/Express)**:
   - `Users / Members`: id, name, email, role, department, avatar, performance_rate, score, active_status
   - `Tasks`: id, code (`SYN-xxx`), title, platform/category, priority, column (`PENDING`, `WORKING`, `COMPLETED`), assignee_id, raw_asset_url, final_output_url, scheduled_date, scheduled_time, admin_notes, created_at, updated_at
   - `TaskChats`: id, task_id, sender_id, message, timestamp
   - `Posts / Content Tracker`: id, company/brand, content_id, title, date, time, type, assigned_to_id, status, live_link
   - `TimeOffRequests`: id, user_id, from_date, to_date, days, reason, status (`PENDING`, `APPROVED`, `REJECTED`), reviewed_by, reviewed_at
   - `ProductionReels`: id, index, title, category, featured, video_link, description, created_at
   - `BrandSyncProjects (Clients)`: id, name, type, budget, lead_id, execution_level (0-100), status, est_completion
   - `Attendance`: id, user_id, date, check_in_time, check_out_time, status (`PRESENT`, `ON LEAVE`, `ABSENT`)
   - `AuditLogs / ActivityFeed`: id, actor_id, action, entity_type, entity_id, details, created_at (for company-wide monitoring)

3. **Real-Time & Monitoring Capabilities**:
   - WebSocket / SSE or polling for live updates across all managers/bosses (attendance check-ins, task status moves, new leave requests, task chat messages)
   - Live notification feed replacing static mock alerts
   - Analytics & Velocity aggregation endpoints computed from real DB records (burndown, completion rates, team leaderboard scores)

4. **Frontend Integration**:
   - Replace `localStorage` persistence in `src/App.jsx` with API client hooks (`fetch` / React Query)
   - Keep both `Fluenta` (Light/Dark) and `Ember` UI themes intact while wiring every action to real backend endpoints.

## Hosting Note
- GitHub Pages (`https://yashutrash.github.io/synchronous-dashboard/`) is temporary for initial UI review.
- When the backend + full monitoring functionality are added, we will migrate hosting to a full-stack platform (e.g., Railway, Render, Fly.io, VPS, or Vercel + managed Postgres).
