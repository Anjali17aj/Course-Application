# Course App — Frontend (React + Material UI)

React SPA for the Course Application.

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

## Requirements

- Node.js **18+**
- npm
- Backend running on port **9090**

## Configuration

`src/config.js` → `API_BASE_URL` (default: `http://localhost:9090`)

Update this if your backend runs on a different host or port.

## Run

```powershell
npm install
npm start
```

Open: http://localhost:3000

## Pages

| Route           | Description                |
|-----------------|----------------------------|
| `/`             | Home                       |
| `/view-courses` | List, search, edit, delete |
| `/add-course`   | Add one course             |
| `/about`        | About                      |
| `/contact`      | Contact                    |

## Production build

```powershell
npm run build
```

Static files are output to `build/`.
