# Course App — Backend (Spring Boot)

Spring Boot REST API for the Course Application.

## Screenshots

UI powered by this API (click to view full size):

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

## Requirements

- Java **21+**
- MySQL on `localhost:3306`
- Maven (optional — use `mvnw.cmd` in this folder)

## Configuration

File: `src/main/resources/application.properties`

| Setting  | Default    |
|----------|------------|
| Port     | `9090`     |
| Database | `mycourse` |
| User     | `root`     |
| Password | `manager`  |

Create the database:

```sql
CREATE DATABASE IF NOT EXISTS mycourse;
```

## Run

```powershell
.\mvnw.cmd spring-boot:run
```

Or with Maven installed:

```powershell
mvn spring-boot:run
```

Verify: http://localhost:9090/api/courses

## API

Full reference: [docs/API.md](docs/API.md)

| Method | Path                | Description      |
|--------|---------------------|------------------|
| GET    | `/api/courses`      | List (paginated) |
| POST   | `/api/courses`      | Create one       |
| GET    | `/api/courses/{id}` | Get one          |
| PUT    | `/api/courses/{id}` | Update           |
| DELETE | `/api/courses/{id}` | Delete           |

Postman collection: `postman/course-app.postman_collection.json`
