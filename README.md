# Course Application

Full-stack course management app: **Spring Boot** REST API + **React** (Material UI) frontend.

## Screenshots

| Page | View |
|------|------|
| Home | [Open screenshot](https://drive.google.com/file/d/1LfMweLKpDP0-SQSDydmdHZAWAifFiHzO/view?usp=sharing) |
| View courses | [Open screenshot](https://drive.google.com/file/d/1kQ2-ad-Iu0Y6Rtn7IbfIswnhRskPXAZp/view?usp=sharing) |
| Add course | [Open screenshot](https://drive.google.com/file/d/1EzHMTH_8UqhVA0OecSeEdSVsNdY1V6ki/view?usp=sharing) |
| About | [Open screenshot](https://drive.google.com/file/d/1vx0ZeKRg4BOBfRfqm1afVn46uM_oWexE/view?usp=sharing) |

[![Home](https://drive.google.com/uc?export=view&id=1LfMweLKpDP0-SQSDydmdHZAWAifFiHzO)](https://drive.google.com/file/d/1LfMweLKpDP0-SQSDydmdHZAWAifFiHzO/view?usp=sharing)
[![View courses](https://drive.google.com/uc?export=view&id=1kQ2-ad-Iu0Y6Rtn7IbfIswnhRskPXAZp)](https://drive.google.com/file/d/1kQ2-ad-Iu0Y6Rtn7IbfIswnhRskPXAZp/view?usp=sharing)
[![Add course](https://drive.google.com/uc?export=view&id=1EzHMTH_8UqhVA0OecSeEdSVsNdY1V6ki)](https://drive.google.com/file/d/1EzHMTH_8UqhVA0OecSeEdSVsNdY1V6ki/view?usp=sharing)
[![About](https://drive.google.com/uc?export=view&id=1vx0ZeKRg4BOBfRfqm1afVn46uM_oWexE)](https://drive.google.com/file/d/1vx0ZeKRg4BOBfRfqm1afVn46uM_oWexE/view?usp=sharing)

## Features

- View, search, and paginate courses
- Add, edit, and delete courses
- Form validation and user-friendly error messages
- Responsive layout with mobile navigation drawer

## Project structure

```
Course-Application/
├── Course App - Backend/     # Spring Boot API (port 9090)
├── Course App - Frontend/    # React SPA (port 3000)
└── README.md
```

See also:

- [Backend README](Course%20App%20-%20Backend/README.md)
- [Frontend README](Course%20App%20-%20Frontend/README.md)

## Tech stack

| Layer    | Technologies                                   |
|----------|------------------------------------------------|
| Frontend | React, React Router, Material UI, Axios      |
| Backend  | Spring Boot 3, Spring Data JPA, MySQL, Java 21 |

## Prerequisites

- Java 21+
- Maven 3.9+ (or use `mvnw.cmd` in the backend folder)
- Node.js 18+
- MySQL on `localhost:3306`

## One-time database setup

```sql
CREATE DATABASE IF NOT EXISTS mycourse;
```

Database settings are in `Course App - Backend/src/main/resources/application.properties` (default DB: `mycourse`, user: `root`).

## Run the app

**Terminal 1 — Backend**

```powershell
cd "Course App - Backend"
.\mvnw.cmd spring-boot:run
```

**Terminal 2 — Frontend**

```powershell
cd "Course App - Frontend"
npm install
npm start
```

| App      | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000        |
| Backend  | http://localhost:9090        |
| API docs | `Course App - Backend/docs/API.md` |

Start the **backend first**, then the frontend.

## Main API endpoints

| Method | Path                    | Description              |
|--------|-------------------------|--------------------------|
| GET    | `/api/courses`          | List (paginated, search) |
| GET    | `/api/courses/{id}`     | Get one                  |
| POST   | `/api/courses`          | Create one               |
| PUT    | `/api/courses/{id}`     | Update                   |
| DELETE | `/api/courses/{id}`     | Delete                   |

## Configuration

- **Backend:** `Course App - Backend/src/main/resources/application.properties`
- **Frontend API URL:** `Course App - Frontend/src/config.js` (`API_BASE_URL`)

## Production build (frontend)

```powershell
cd "Course App - Frontend"
npm run build
```

Output is in `Course App - Frontend/build/`.
