# Interview Tracker & Preparation Platform — Build Notes

---

## Steps 1–18 Complete ✅

Everything except deployment (Step 19) has been built. Here's what was created and how it all works.

---

## The Big Picture

There are three separate pieces:
1. **main-app** — the main Spring Boot server (port 8080). This is where users log in, track interviews, do DSA, etc.
2. **notification-service** — a small second Spring Boot server (port 8081). It only handles notifications and streaks.
3. **frontend** — a React app. The user opens this in their browser.

The React app talks to main-app for everything. Main-app quietly calls notification-service in the background when things happen (like solving a DSA problem). If notification-service is down, main-app keeps working normally.

---

## main-app (Port 8080)

### Files created under `main-app/src/main/java/com/interviewtracker/app/`

#### entity/ — Java classes that map to database tables
- `User.java` → maps to `users` table
- `Interview.java` → maps to `interviews` table
- `InterviewRound.java` → maps to `interview_rounds` table
- `DsaProblem.java` → maps to `dsa_problems` table
- `UserProblemProgress.java` → maps to `user_problem_progress` table
- `PrepNote.java` → maps to `prep_notes` table
- `Subscription.java` → maps to `subscriptions` table
- `NotificationPreferences.java` → maps to `notification_preferences` table

#### repository/ — interfaces that let us read/write to the database
One repository per entity. Spring JPA generates the SQL automatically — you just call methods like `findByUserId(id)`.

#### service/ — the business logic (what the app actually does)
- `AuthService.java` — register, login, get current user
- `InterviewService.java` — add/edit/delete interviews and rounds; notifies notification-service
- `DsaService.java` — fetch problems, update progress, get topic summary; notifies when solved
- `PrepNoteService.java` — create/edit/delete prep notes
- `PaymentService.java` — create Razorpay order, verify payment webhook signature (HMAC SHA256), upgrade user to premium
- `PreferencesService.java` — get/update notification preferences
- `UserDetailsServiceImpl.java` — Spring Security needs this to look up users by email

#### controller/ — the API endpoints (what the frontend calls)
- `AuthController.java` → `/api/auth/*`
- `InterviewController.java` → `/api/interviews/*`
- `DsaController.java` → `/api/dsa/*`
- `PrepNoteController.java` → `/api/notes/*`
- `PaymentController.java` → `/api/payment/*`
- `PreferencesController.java` → `/api/preferences`

#### security/
- `JwtUtil.java` — creates and validates JWT tokens
- `JwtAuthFilter.java` — runs on every request, checks the `Authorization: Bearer <token>` header, loads the user

#### config/
- `SecurityConfig.java` — tells Spring Security which endpoints need a JWT and which are public (register, login, payment webhook)
- `AppConfig.java` — creates the RestTemplate bean used to call notification-service

#### exception/
- `GlobalExceptionHandler.java` — catches errors and returns clean JSON error messages

#### dto/ — data transfer objects (shapes of request/response bodies)
- `RegisterRequest.java`, `LoginRequest.java`, `AuthResponse.java`
- `InterviewRequest.java`, `InterviewRoundRequest.java`
- `ProgressRequest.java`, `PrepNoteRequest.java`
- `PreferencesRequest.java`

### Resources
- `application.properties` — database URL, JWT secret, Razorpay keys, Gmail SMTP. Fill in your real values here.
- `schema.sql` — reference SQL to create all 8 tables manually if needed
- `data.sql` — seeds 55 DSA problems (Arrays, Two Pointers, Sliding Window, Stack, Binary Search, Linked List, Trees, Dynamic Programming, Graphs) on first run

---

## notification-service (Port 8081)

### Files created under `notification-service/src/main/java/com/interviewtracker/notification/`

#### entity/
- `Notification.java` → maps to `notifications` table in `notification_db`
- `Streak.java` → maps to `streaks` table in `notification_db`

#### repository/
- `NotificationRepository.java` — fetch unread notifications per user
- `StreakRepository.java` — find streak by userId + type

#### service/
- `NotificationService.java` — handles all 4 events (dsa solved, interview added, round scheduled, premium activated), saves notifications, updates streaks with break/extend/reset logic

#### controller/
- `NotificationController.java` — all 8 endpoints: 4 for main-app to call, 4 for the frontend to call

#### scheduler/
- `DailyScheduler.java` — runs at 8 PM every night via `@Scheduled`. Checks stale applications, upcoming interviews, weekly DSA progress. Also runs weekly Sunday email summary for premium users.

#### config/
- `AppConfig.java` — RestTemplate bean (for calling main-app's internal APIs if needed)

### How streaks work
Every time a user solves a DSA problem or adds an interview:
- If today is the day after last activity → streak continues (count + 1)
- If today is the same day → already counted, skip (no double counting)
- If more than 1 day has passed → streak resets to 1
- The longest streak is always tracked

---

## frontend (React + Vite)

### Core infrastructure
- `src/api/axiosInstance.js` — Axios with base URL `http://localhost:8080`. Automatically attaches `Authorization: Bearer <token>` header to every request. On 401 error, clears storage and sends to login page.
- `src/api/notificationApi.js` — Separate Axios for `http://localhost:8081` (notification service)
- `src/context/AuthContext.jsx` — Stores user info in React state + localStorage. Provides `login()` and `logout()` to all pages.
- `src/components/Navbar.jsx` — Top navigation bar with links, bell icon (shows unread count, polls every 30 seconds), logout button
- `src/components/ProtectedRoute.jsx` — Redirects to /login if no user in context

### Pages
| Page | Route | What it does |
|------|-------|--------------|
| Landing | `/` | Hero section, feature cards, pricing table |
| Register | `/register` | Create account, auto-login after |
| Login | `/login` | Login, save JWT + user to localStorage |
| Dashboard | `/dashboard` | Stats (total apps, scheduled, offers, DSA solved, streak), recent applications, DSA summary |
| Interviews | `/interviews` | All applications, filter by status, search by company/role, add new |
| Interview Detail | `/interviews/:id` | Edit application, add/view/delete rounds as a timeline |
| DSA | `/dsa` | Filter by topic + difficulty, check off solved problems |
| Notes | `/notes` | Create, edit, delete prep notes in a card grid |
| Notifications | `/notifications` | Unread notifications with mark-read buttons |
| Premium | `/premium` | Pricing cards, triggers Razorpay checkout popup on click |
| Profile | `/profile` | Account info, toggle email/study reminders |

---

## How to run locally

### First time only — create the databases
Open MySQL Workbench or terminal and run:
```sql
CREATE DATABASE interview_tracker_db;
CREATE DATABASE notification_db;
```

### Fill in your real config values
In `main-app/src/main/resources/application.properties`:
- Set `spring.datasource.password` to your MySQL root password
- Set `jwt.secret` to any random string (at least 32 characters)
- Set `razorpay.key.id` and `razorpay.key.secret` from your Razorpay test dashboard
- Set `spring.mail.username` and `spring.mail.password` (Gmail app password)

In `notification-service/src/main/resources/application.properties`:
- Set `spring.datasource.password` to your MySQL root password
- Set `spring.mail.username` and `spring.mail.password`

### Run everything
```bash
# Terminal 1 — main app
cd main-app
mvn spring-boot:run

# Terminal 2 — notification service
cd notification-service
mvn spring-boot:run

# Terminal 3 — frontend
cd frontend
npm run dev
```

Open browser at http://localhost:5173

The first time main-app starts, JPA will auto-create all tables in `interview_tracker_db`. The data.sql will seed all 55 DSA problems.

---

## Step 19 — Deployment (TODO)

Still to do:
1. Deploy main-app on Render or Railway
2. Deploy notification-service on Render or Railway (as a separate service)
3. Deploy frontend on Vercel
4. Update `axiosInstance.js` base URL and `notificationApi.js` base URL to deployed URLs
5. Update `notification.service.url` in main-app's application.properties to deployed notification-service URL
6. Test the full flow end to end
