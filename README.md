# CampusFlow 🚀
### AI-Powered Multi-College Digital Canteen Token Management System

CampusFlow is a modernized, multi-college digital canteen token management system engineered with a **React 18 JSX Frontend**, a **Java 17 Spring Boot Backend**, and an **Oracle AI Database 26ai Free** persistence layer.

Designed specifically for physical campus cafeterias, CampusFlow eliminates chaotic counter queues by providing first-come, first-served (**FCFS**) digital tokens, live queue telemetry, approximate wait times, and an authoritative **2-minute arrival window** when a student's token is called.

---

## 🏛️ Multi-College Architecture

CampusFlow enforces strict institutional domain isolation:
1. **Karpagam College of Engineering (KCE)** — Domain: `@kce.ac.in`
   - *KCE Canteen 1* (Main Block Ground Floor)
   - *KCE Canteen 2* (Mechanical Block Food Court)
2. **Karpagam Institute of Technology (KIT)** — Domain: `@kit.ac.in`
   - *KIT Canteen 1* (Central Campus Dining Plaza)
3. **Karpagam Academy of Higher Education (KAHE)** — Domain: `@kahe.edu.in`
   - *KAHE Canteen 1* (Block B Student Center)
   - *KAHE Canteen 2* (South Gate Express Cafeteria)

> Students only see and book at canteens belonging to their verified institution. Canteen vendors are cryptographically locked to their assigned physical counter.

---

## 🔑 Core Product Workflows

### 1. Student Flow
```
Student Login / Registration (@kce.ac.in -> KCE auto-detected)
       ↓
Student Dashboard (College Canteen Token Counts, Hot-Sale Meals & Snacks)
       ↓
Select Canteen → View Available Food & Snacks → Book Token
       ↓
Receive FCFS Token (e.g. Token #127) with Estimated Wait (11-14 mins)
       ↓
Token Becomes NEXT (Live 2-Minute Countdown Activated)
       ↓
Visit Physical Canteen Counter → Show Token #127 → Pay at Counter
       ↓
Food Collected → Vendor marks DISTRIBUTED → Order moves to History
```

### 2. The 2-Minute No-Show Rule
- When a token transitions to `NEXT`, a server-side **2-minute countdown** begins (`called_at + 120s`).
- The timer displays prominently in both the Student and Vendor interfaces.
- If the student fails to arrive within 2 minutes:
  - Spring Boot background scheduler (`NoShowTokenScheduler`) auto-cancels the token (`status = CANCELLED`).
  - The next waiting token is immediately promoted to `NEXT`.
  - An instant WebSocket event (`NO_SHOW_EXPIRED`) is broadcasted to update all screens without page refreshes.

### 3. Vendor Flow & AI Insights
- **Live FCFS Queue**: Real-time counter with `[Food Collected & Paid (Mark DISTRIBUTED)]` and `[Cancel / Mark No-Show]`.
- **Food Management**: CRUD food & snacks catalog, update prices, toggle availability (`AVAILABLE` / `UNAVAILABLE`).
- **4 AI Intelligence Modules**:
  1. **Hot-Sale Food Analysis**: Daily top 3 meals by order count.
  2. **Hot-Sale Snack Analysis**: Daily top 3 snacks during interval rush.
  3. **Demand Prediction**: Statistical and trend forecast with clear vendor preparation directives (e.g., *"Prepare approximately 65 portions of Chicken Rice and 52 portions of Fried Rice"*).
  4. **Queue Intelligence**: Crowd pattern analysis with peak window detection (`12:45 PM – 1:15 PM`) and dynamic wait ranges (`11–14 minutes`).

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18 (pure JSX), Vite, Tailwind CSS, React Router v6, Axios, Recharts, Lucide Icons, STOMP/SockJS |
| **Backend** | Java 17, Spring Boot 3.3.4, Spring Web, Spring Data JPA, Hibernate, Spring Security, JWT (JJWT 0.12), WebSocket/STOMP |
| **Database** | Oracle AI Database 26ai Free / 23ai (`ojdbc11`), Sequences, Check Constraints, Performance Indexes |
| **API Docs** | Springdoc OpenAPI / Swagger UI 2.6.0 |

---

## 📂 Project Structure

```
AGENTVERSE/
├── frontend/                     # React 18 + Vite Frontend Application
│   ├── src/
│   │   ├── components/           # Common, Student, and Vendor UI Components
│   │   ├── context/              # AuthContext (Role authentication & storage)
│   │   ├── layouts/              # StudentLayout, VendorLayout, AdminLayout
│   │   ├── pages/
│   │   │   ├── auth/             # Login, StudentRegister with domain detection
│   │   │   ├── student/          # Dashboard, TokenBooking, Canteens, Orders, Profile
│   │   │   ├── vendor/           # Dashboard, Queue, Foods, History, AIInsights
│   │   │   └── admin/            # Dashboard, CollegeManager
│   │   └── services/             # Axios API services & WebSocket STOMP client
│   └── package.json
├── backend/                      # Spring Boot 3 Java Backend Application
│   ├── src/main/java/com/campusflow/
│   │   ├── ai/                   # Sales, Demand, and Queue Intelligence Services
│   │   ├── config/               # Security, Web CORS, WebSocket, OpenAPI config
│   │   ├── controller/           # Auth, Student, Vendor, Admin, Token, AI Controllers
│   │   ├── dto/                  # Data Transfer Objects
│   │   ├── entity/               # College, User, Canteen, FoodItem, TokenOrder entities
│   │   ├── repository/           # Spring Data JPA Repositories
│   │   ├── scheduler/            # NoShowTokenScheduler (2-minute arrival rule)
│   │   ├── security/             # JWT Token Provider & Filter
│   │   └── service/              # Core business services
│   ├── src/main/resources/       # application.yml configured for Oracle 26ai Free
│   └── pom.xml
├── database/                     # Oracle SQL Developer Scripts
│   ├── campusflow_oracle_schema.sql  # DDL Tables, Constraints & Indexes
│   └── campusflow_oracle_seed.sql    # Seed Colleges, Canteens, Food & AI History
└── README.md
```

---

## 🚀 Setup & Execution Guide

### 1. Database Setup (Oracle SQL Developer)
1. Open **Oracle SQL Developer**.
2. Connect to your Oracle database instance:
   - **Host**: `localhost`
   - **Port**: `1521`
   - **Service Name**: `FREEPDB1` (or your PDB)
   - **Username**: `SYSTEM`
   - **Password**: `Oracle123`
3. Execute `database/campusflow_oracle_schema.sql` to create all normalized tables, foreign keys, and indexes.
4. Execute `database/campusflow_oracle_seed.sql` to seed the 3 colleges, 5 canteens, 5 vendors, demo students, menus, and realistic historical sales for the AI module.

### 2. Backend Execution (Spring Boot)
Ensure Java 17 is installed. Run from the `backend/` directory:
```bash
cd backend
mvn spring-boot:run
```
- API Base URL: `http://localhost:8080/api`
- Swagger UI Documentation: `http://localhost:8080/swagger-ui.html`
- STOMP WebSocket Endpoint: `http://localhost:8080/ws`

### 3. Frontend Execution (React + Vite)
Run from the `frontend/` directory:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 👥 Demo Login Credentials

| Role | Email | Password | College / Notes |
|---|---|---|---|
| **Student** | `shalini@kce.ac.in` | `password123` | Karpagam College of Engineering (KCE) |
| **Student (KIT)** | `priya@kit.ac.in` | `password123` | Karpagam Institute of Technology (KIT) |
| **Student (KAHE)** | `vignesh@kahe.edu.in` | `password123` | Karpagam Academy of Higher Education (KAHE) |
| **Vendor** | `vendor1.kce@kce.ac.in` | `password123` | KCE Canteen 1 Terminal |
| **Vendor** | `vendor2.kce@kce.ac.in` | `password123` | KCE Canteen 2 Terminal |
| **Vendor** | `vendor1.kit@kit.ac.in` | `password123` | KIT Canteen 1 Terminal |
| **Admin** | `admin@campusflow.edu` | `password123` | Multi-College System Administration |

*(The frontend includes a 1-click **Demo Persona Switcher** in the top navigation bar for seamless evaluation!)*

---

## 📡 Key REST Endpoints

### Authentication
- `POST /api/auth/register` — Register student with institutional domain resolution
- `POST /api/auth/login` — Sign in as student, vendor, or admin

### Student Portal
- `GET /api/student/dashboard` — College canteens, daily hot foods & snacks, active token
- `GET /api/student/canteens` — College-isolated canteens list
- `GET /api/canteens/{id}/foods` — Available food & snack menu
- `POST /api/tokens/book` — Generate FCFS digital token
- `POST /api/tokens/{id}/cancel` — Cancel active waiting token
- `GET /api/student/orders` — Active tokens and historical dispatches

### Vendor Portal
- `GET /api/vendor/dashboard` — Real-time counter metrics, NEXT token, queue speed
- `GET /api/vendor/tokens/active` — Active queue in FCFS order
- `POST /api/vendor/tokens/{id}/distributed` — Mark order collected and paid
- `POST /api/vendor/tokens/{id}/no-show` — Enforce 2-minute arrival rule cancellation
- `GET /api/vendor/foods` — Canteen food catalog
- `POST /api/vendor/foods` — Add new food/snack
- `PATCH /api/vendor/foods/{id}/availability` — Instant Available / Unavailable toggle
- `DELETE /api/vendor/foods/{id}` — Remove item

### AI Intelligence Modules
- `GET /api/ai/hot-sales` — Daily Top 3 Hot Food / Snacks rankings
- `GET /api/ai/demand-prediction` — Recommended preparation portion forecasts
- `GET /api/ai/queue-insights` — Peak rush period and dynamic wait estimations
