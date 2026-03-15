# ThaiBev Online Assessment – No.2 (Login/Register + JWT)

**Stack:** Angular 17 + Go (Gin) + SQLite + JWT

---

## 📁 Project Structure

```
thaibev-assessment/
├── backend/          ← Go + Gin REST API
│   ├── main.go
│   ├── config/       ← JWT secret config
│   ├── database/     ← GORM + SQLite init
│   ├── handlers/     ← auth.go (register/login), user.go (me)
│   ├── middleware/   ← JWT verification middleware
│   └── models/       ← User model
└── frontend/         ← Angular 17 Standalone
    └── src/app/
        ├── pages/
        │   ├── login/      ← IT 02-1
        │   ├── register/   ← IT 02-2
        │   └── dashboard/  ← IT 02-3
        ├── services/       ← AuthService (HTTP + token management)
        ├── guards/         ← authGuard / guestGuard
        └── interceptors/   ← JWT Bearer token injector
```

---

## 🚀 Quick Start

### 1. Backend (Go)

```bash
cd backend
go mod tidy
go run main.go
# → Server running on http://localhost:8080
```

### 2. Frontend (Angular)

```bash
cd frontend
npm install
npm start
# → App running on http://localhost:4200
```

---

## 🔗 API Endpoints

| Method | Endpoint        | Auth     | Description           |
|--------|----------------|----------|-----------------------|
| POST   | /api/register  | Public   | สมัครสมาชิก          |
| POST   | /api/login     | Public   | เข้าสู่ระบบ + JWT    |
| GET    | /api/me        | 🔒 JWT   | ดึงข้อมูลผู้ใช้งาน  |

### POST /api/register
```json
{ "username": "pleum", "password": "123456", "confirmPassword": "123456" }
```

### POST /api/login
```json
{ "username": "pleum", "password": "123456" }
// Response: { "token": "eyJ...", "username": "pleum", "expires_in": 86400 }
```

---

## 🔐 Security Features

- **bcrypt** (cost=12) — password hashing, never stored in plaintext
- **JWT HS256** — signed token with 24h expiry, validated server-side
- **Safe JWT claim extraction** — comma-ok type assertion in middleware ป้องกัน server panic จาก malformed token
- **Route Guards** — Angular `authGuard` / `guestGuard` protect pages
- **HTTP Interceptor** — auto-injects `Authorization: Bearer <token>` on every request
- **Generic error messages** — prevents user enumeration on login
- **Token expiry check** — client-side JWT decode to detect expired sessions
- **Login time from JWT `iat`** — dashboard แสดงเวลา login จริงจาก token claim

---

## 📱 Screen Flow

```
IT 02-1 (Login)
  ↓ กดสมัครสมาชิก
IT 02-2 (Register) → กด สมัครสมาชิก → IT 02-1
  ↓ กดลงชื่อเข้าใช้งาน
IT 02-3 (Dashboard) — แสดงชื่อผู้ใช้ + JWT token info
  ↓ กดออกจากระบบ
IT 02-1 (Login)
```
