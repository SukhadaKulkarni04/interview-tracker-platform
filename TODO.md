# Interview Tracker & Preparation Platform — Task Checklist

## Step 1 — Main App Project Setup
- [x] Create Spring Boot project (Web, JPA, MySQL Driver, Spring Security, Mail)
- [x] Add JWT library (jjwt) to pom.xml
- [x] Add Razorpay Java SDK to pom.xml
- [x] Configure application.properties
- [ ] Create two MySQL databases: interview_tracker_db and notification_db  ← YOU must do this

## Step 2 — Database Tables
- [x] Create all 8 tables in interview_tracker_db (JPA ddl-auto=update handles this on first run)
- [x] Seed dsa_problems with 50+ problems from Neetcode 150 (data.sql)

## Step 3 — Auth
- [x] User entity and UserRepository
- [x] POST /api/auth/register — BCrypt password hash, save user, auto-create notification_preferences row
- [x] POST /api/auth/login — verify password, return JWT
- [x] GET /api/auth/me — return user from JWT
- [x] JWT filter — validate token on every request

## Step 4 — Interviews CRUD
- [x] Interview entity + InterviewRepository
- [x] All 5 interview endpoints
- [x] InterviewRound entity + repository
- [x] All 4 round endpoints

## Step 5 — DSA Module
- [x] DSAProblem entity + repository
- [x] UserProblemProgress entity + repository
- [x] All 3 DSA endpoints

## Step 6 — Prep Notes CRUD
- [x] PrepNote entity + repository
- [x] All 4 notes endpoints

## Step 7 — Razorpay Integration
- [x] POST /api/payment/create-order
- [x] POST /api/payment/webhook with HMAC signature verification
- [x] GET /api/payment/status
- [x] On success call /api/notify/premium-activated (try-catch)

## Step 8 — Notification Preferences
- [x] NotificationPreferences entity + repository
- [x] GET and PUT /api/preferences

## Step 9 — Wire RestTemplate Calls
- [x] Configure RestTemplate bean
- [x] Call notification service after DSA solved, interview added, round scheduled
- [x] All calls wrapped in try-catch

## Step 10 — Notification Service Project Setup
- [x] New Spring Boot project, port 8081, notification_db
- [x] Enable @EnableScheduling

## Step 11 — Notifications Feature
- [x] Notification entity + repository
- [x] All 4 internal POST endpoints
- [x] GET, PUT read, PUT read-all endpoints

## Step 12 — Streaks Feature
- [x] Streak entity + repository
- [x] GET /api/streaks/{userId}
- [x] Update streak on dsa-solved and interview-added
- [x] Reset streak if last_activity_date > 1 day ago

## Step 13 — Scheduled Jobs
- [x] @Scheduled job every night 8 PM
- [x] Check stale applications (7+ days no update)
- [x] Check upcoming interviews (tomorrow)
- [x] Check weekly DSA progress
- [x] Email reminders for premium users (JavaMailSender)
- [x] Weekly summary email every Sunday for premium users

## Step 14 — Frontend Setup
- [x] Create React app with Vite
- [x] Install axios, react-router-dom
- [x] Axios instance with base URL and JWT interceptor
- [x] React Router with all routes

## Step 15 — Auth Pages
- [x] Landing page
- [x] /register
- [x] /login — store JWT in localStorage
- [x] Protected route wrapper

## Step 16 — Core Pages
- [x] /dashboard
- [x] /interviews with status filter
- [x] /interviews/:id with rounds timeline
- [x] /dsa with filters and progress bar
- [x] /notes

## Step 17 — Notifications and Premium
- [x] Bell icon in navbar — poll every 30 seconds
- [x] /notifications page
- [x] /premium page with Razorpay checkout
- [x] Load Razorpay JS, open checkout popup, handle success

## Step 18 — Profile
- [x] /profile page
- [x] Notification preference toggles

## Step 19 — Deployment
- [x] Dockerfiles created for both Spring Boot apps
- [x] application.properties updated with Railway env var support
- [x] Frontend updated to use VITE_API_URL / VITE_NOTIF_URL env vars
- [x] Initial git commit made (91 files)
- [ ] Push to GitHub (new repo)
- [ ] Railway: add MySQL plugin → create both databases
- [ ] Railway: deploy main-app service → set env vars
- [ ] Railway: deploy notification-service → set env vars
- [ ] Deploy frontend on Vercel → set VITE_API_URL and VITE_NOTIF_URL
- [ ] Test full flow end to end
