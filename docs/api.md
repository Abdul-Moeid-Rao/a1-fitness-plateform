# API Documentation

Base URL: `/api`

All endpoints return JSON. Authenticated endpoints require a valid session cookie (set by Better Auth on login/register).

Admin endpoints require `session.user.role === "ADMIN"`.

---

## Auth

Handled by Better Auth at `/api/auth/[...all]`. See [Better Auth docs](https://www.better-auth.com/docs) for full reference.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/sign-up/email` | Register |
| POST | `/api/auth/sign-in/email` | Login |
| POST | `/api/auth/sign-out` | Logout |
| POST | `/api/auth/request-password-reset` | Request password reset email |
| POST | `/api/auth/reset-password` | Reset password with token |
| GET | `/api/auth/get-session` | Get current session |

---

## Profile

### PATCH /api/profile

Update the authenticated user's profile.

**Auth:** Required

**Body:**
```json
{
  "name": "John Doe",
  "heightCm": 175,
  "weightKg": 70,
  "age": 25,
  "gender": "male",
  "activityLevel": "moderate"
}
```

**Response:** Updated user object.

---

## Exercises

### GET /api/exercises

List exercises with optional filters.

**Auth:** None

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Search by name (case-insensitive) |
| `muscle` | string | Comma-separated muscle groups |
| `equipment` | string | Comma-separated equipment types |
| `difficulty` | string | Comma-separated difficulties |

**Response:** Array of exercise objects.

### GET /api/exercises/[id]

Get a single exercise by ID.

**Auth:** None

### POST /api/exercises

Create a new exercise.

**Auth:** Admin

**Body:**
```json
{
  "name": "Barbell Squat",
  "slug": "barbell-squat",
  "muscleGroup": "Legs",
  "equipment": "Barbell",
  "difficulty": "Intermediate",
  "instructions": "..."
}
```

### PATCH /api/exercises/[id]

Update an exercise.

**Auth:** Admin

### DELETE /api/exercises/[id]

Delete an exercise.

**Auth:** Admin

---

## Articles

### GET /api/articles

List published articles with pagination.

**Auth:** None

**Query params:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page (max 50) |

**Response:**
```json
{
  "articles": [...],
  "total": 6,
  "page": 1,
  "totalPages": 1
}
```

### GET /api/articles/[id]

Get a single article by ID.

**Auth:** None

### POST /api/articles

Create a new article.

**Auth:** Admin

**Body:**
```json
{
  "title": "Article Title",
  "slug": "article-title",
  "excerpt": "Short description...",
  "content": "Full content...",
  "published": true
}
```

### PATCH /api/articles/[id]

Update an article.

**Auth:** Admin

### DELETE /api/articles/[id]

Delete an article.

**Auth:** Admin

---

## Users (Admin)

### GET /api/users

List all users with pagination.

**Auth:** Admin

**Query params:** `page`, `limit` (max 100)

### GET /api/users/[id]

Get a single user.

**Auth:** Admin

### PATCH /api/users/[id]

Update a user.

**Auth:** Admin

**Note:** Cannot change your own role.

### DELETE /api/users/[id]

Delete a user.

**Auth:** Admin

**Note:** Cannot delete your own account.

---

## Progress

### GET /api/progress

Get the authenticated user's progress records.

**Auth:** Required

### POST /api/progress

Create a progress record.

**Auth:** Required

**Body:**
```json
{
  "weightKg": 70.5,
  "bodyFat": 15.2,
  "chestCm": 100,
  "waistCm": 80,
  "armsCm": 35,
  "note": "Feeling strong"
}
```

### PATCH /api/progress/[id]

Update a progress record (owner only).

**Auth:** Required

### DELETE /api/progress/[id]

Delete a progress record (owner only).

**Auth:** Required

---

## Calculators

### POST /api/calculators

Save a calculator result to the user's profile.

**Auth:** Required

**Body:**
```json
{
  "type": "bmi",
  "inputs": { "weightKg": 70, "heightCm": 175 },
  "result": 22.9
}
```

**Valid types:** `bmi`, `bmr`, `tdee`, `calories`, `protein`, `water`

### GET /api/calculators

Get the authenticated user's last 50 calculator results.

**Auth:** Required

---

## Contact

### POST /api/contact

Submit a contact form message.

**Auth:** None

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello!"
}
```

**Response:** `{ "success": true }`

---

## Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Bad request — missing or invalid fields |
| 401 | Unauthorized — no valid session |
| 403 | Forbidden — insufficient permissions |
| 404 | Not found |
| 500 | Server error |

```json
{ "error": "Error message" }
```
