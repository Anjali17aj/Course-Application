# Course App — REST API Documentation

| | |
|---|---|
| **Application** | `course-app` |
| **Base URL** | `http://localhost:9090` |
| **API prefix** | `/api/courses` |
| **Format** | `application/json` |
| **Main class** | `com.courseapp.course.CourseApplication` |
| **Database** | MySQL `mycourse` |

---

## Quick reference

| # | Method | Endpoint | Body | Success |
|---|--------|----------|------|---------|
| 1 | GET | `/api/courses` | — | 200 (page) |
| 2 | GET | `/api/courses/{courseId}` | — | 200 |
| 3 | POST | `/api/courses` | **One** JSON object | 201 |
| 4 | PUT | `/api/courses/{courseId}` | One JSON object | 200 |
| 5 | DELETE | `/api/courses/{courseId}` | — | 204 |

> **`{courseId}`** must be a **numeric** id (e.g. `1`, `42`).

---

## Which endpoint should I use?

| You want to… | Use |
|--------------|-----|
| Add **one** course | `POST /api/courses` with `{ "title", "description" }` |
| List / search courses | `GET /api/courses` |
| Get / update / delete by id | `GET` / `PUT` / `DELETE /api/courses/{id}` |

**Note:** `POST /api/courses` accepts a **single** JSON object, not an array.

---

## Headers

| Header | Value | Required for |
|--------|-------|----------------|
| `Content-Type` | `application/json` | POST, PUT |
| `Accept` | `application/json` | Optional |

---

## Data models

### CourseRequest (create / update body)

| Field | Type | Required | Rules |
|-------|------|----------|--------|
| `title` | string | Yes | Not blank |
| `description` | string | Yes | Not blank |

```json
{
  "title": "Spring Boot Fundamentals",
  "description": "REST APIs, JPA, and Spring Boot basics."
}
```

- Do **not** send `id` on create — it is auto-generated.
- Update (`PUT`) also uses only `title` and `description`.

---

### Course (response)

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Auto-generated |
| `title` | string | Course title |
| `description` | string | Course description |
| `createdAt` | string (ISO-8601) | Created time |
| `updatedAt` | string (ISO-8601) | Last updated time |

```json
{
  "id": 1,
  "title": "Spring Boot Fundamentals",
  "description": "REST APIs, JPA, and Spring Boot basics.",
  "createdAt": "2026-05-27T10:15:30Z",
  "updatedAt": "2026-05-27T10:15:30Z"
}
```

---

### ErrorResponse (4xx)

| Field | Type | Description |
|-------|------|-------------|
| `timestamp` | string | Error time |
| `status` | number | HTTP status |
| `error` | string | Short label |
| `message` | string | Explanation |
| `path` | string | Request path |
| `details` | string[] \| null | Validation or parse details |

---

### Paged list (`GET /api/courses`)

| Field | Description |
|-------|-------------|
| `content` | Array of `Course` on this page |
| `totalElements` | Total matching courses |
| `totalPages` | Total pages |
| `size` | Page size |
| `number` | Current page (0-based) |
| `first`, `last`, `empty` | Page flags |

---

## Endpoints (detail)

### 1. List courses

```
GET /api/courses
```

| Query param | Default | Description |
|-------------|---------|-------------|
| `page` | `0` | Page index (0-based) |
| `size` | `10` | Items per page |
| `title` | — | Search title (contains, ignore case) |

```
GET http://localhost:9090/api/courses
GET http://localhost:9090/api/courses?page=0&size=5
GET http://localhost:9090/api/courses?title=react&page=0&size=10
```

**Response: `200 OK`**

```json
{
  "content": [
    {
      "id": 1,
      "title": "React for Beginners",
      "description": "Components, hooks, and routing.",
      "createdAt": "2026-05-27T10:00:00Z",
      "updatedAt": "2026-05-27T10:00:00Z"
    }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "size": 10,
  "number": 0,
  "first": true,
  "last": true,
  "empty": false
}
```

---

### 2. Get course by ID

```
GET /api/courses/{courseId}
```

| Path param | Type | Rules |
|------------|------|--------|
| `courseId` | number | Digits only, e.g. `1` |

```
GET http://localhost:9090/api/courses/1
```

**Response: `200 OK`** — one `Course`

**`404 Not Found`**

```json
{
  "timestamp": "2026-05-27T12:00:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Course not found with id: 99",
  "path": "/api/courses/99",
  "details": null
}
```

---

### 3. Create one course

```
POST /api/courses
```

**Body:** one object `{ "title", "description" }` — **not** an array.

```
POST http://localhost:9090/api/courses
```

```json
{
  "title": "React for Beginners",
  "description": "Components, hooks, state management, and routing."
}
```

**Response: `201 Created`** — created `Course`

**`400`** — validation failed

```json
{
  "status": 400,
  "error": "Validation Failed",
  "message": "Invalid request body",
  "details": ["title: Title is required"]
}
```

---

### 4. Update course

```
PUT /api/courses/{courseId}
```

| Path param | Type | Rules |
|------------|------|--------|
| `courseId` | number | Digits only |

```
PUT http://localhost:9090/api/courses/1
```

```json
{
  "title": "React Advanced",
  "description": "Updated description."
}
```

**Response: `200 OK`** — updated `Course`  
**`404`** — id not found  
**`400`** — validation failed

---

### 5. Delete course

```
DELETE /api/courses/{courseId}
```

```
DELETE http://localhost:9090/api/courses/1
```

**Response: `204 No Content`** (empty body)  
**`404`** — id not found

---

## Troubleshooting (Postman)

| Problem | Cause | Fix |
|---------|--------|-----|
| **400** on `POST /api/courses` with `[...]` | Array sent to single-create URL | Send one `{ "title", "description" }` object per request |
| **400** generic / parse error | Malformed JSON | Validate JSON in Postman (syntax highlight) |
| Connection refused | Backend not running | Start on port **9090** |

---

## HTTP status codes

| Code | When |
|------|------|
| 200 | GET, PUT success |
| 201 | POST create success |
| 204 | DELETE success |
| 400 | Bad JSON or validation |
| 404 | Course id not found |
| 405 | Wrong HTTP method for URL |
| 500 | Server error |

---

## Postman

1. **Import:** `Course App - Backend/postman/course-app.postman_collection.json`
2. **Variable:** `baseUrl` = `http://localhost:9090`
3. **After create:** copy `id` → collection variable `courseId` for GET/PUT/DELETE

### Suggested test order

1. `POST /api/courses` — create a course  
2. `GET /api/courses` — verify list  
3. `GET /api/courses/1` — one course  
4. `PUT /api/courses/1` — update  
5. `GET /api/courses?title=react` — search  
6. `DELETE /api/courses/1` — delete  
7. `GET /api/courses/1` — expect 404

---

## Run the backend

1. MySQL running, database `mycourse` created  
2. Credentials in `src/main/resources/application.properties`  
3. From `Course App - Backend`:

```bash
mvn spring-boot:run
```

4. API: `http://localhost:9090`  
5. Main class (IDE): `com.courseapp.course.CourseApplication`

---

## Frontend

React app (`http://localhost:3000`) uses:

- `GET/POST/PUT/DELETE` → `http://localhost:9090/api/courses`
