<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:14233f,100:396bd6&height=175&section=header&text=DEVSIL%20Career%20Studio&fontSize=42&fontColor=ffffff&animation=fadeIn" alt="Career Studio banner" />

### AI-assisted job analysis, resume tailoring, and document generation

[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react&logoColor=20232a)](frontend/package.json)
[![Node.js](https://img.shields.io/badge/API-Node.js-339933?logo=nodedotjs&logoColor=white)](backend/package.json)
[![Database](https://img.shields.io/badge/Data-Prisma%20%2B%20SQLite-2d3748?logo=prisma&logoColor=white)](backend/prisma/schema.prisma)
[![AI](https://img.shields.io/badge/AI-Groq%20%2B%20Gemini-5b4bb7)](backend/src)

[Source repository](https://github.com/sohailahmed-bsrh/job-analyzer) · [Portfolio](https://sohail.devsil.com) · [LinkedIn](https://www.linkedin.com/in/sohail-ahmed-devsil/)

</div>

## What it does

Career Studio is a web application for turning a candidate profile and a target job description into structured job-fit notes and tailored application documents. The React client communicates with a Node.js API. The backend contains the AI integrations, persistence layer, and document-generation code.

## Main capabilities

- Build or import a candidate profile and review its extracted content.
- Analyze a job description and surface skills, requirements, and gaps for review.
- Create and preview targeted resume and cover-letter drafts.
- Persist application data with Prisma and SQLite.
- Export documents through the backend's existing PDF workflow.

AI-generated text is a draft. Review all claims, dates, skills, and formatting before sending an application.

## Interface preview

<div align="center">
  <table>
    <tr>
      <td align="center"><strong>Candidate dashboard</strong><br /><img src="docs/screenshots/1.png" alt="Career Studio dashboard" width="420" /></td>
      <td align="center"><strong>Job analysis</strong><br /><img src="docs/screenshots/2.png" alt="Job analysis and fit review" width="420" /></td>
    </tr>
    <tr>
      <td align="center"><strong>Candidate profile</strong><br /><img src="docs/screenshots/5.png" alt="Candidate profile editor" width="420" /></td>
      <td align="center"><strong>Document preview</strong><br /><img src="docs/screenshots/9.png" alt="Generated application document preview" width="420" /></td>
    </tr>
  </table>
</div>

## Project structure

```text
frontend/       React and Vite client
backend/        API, AI providers, Prisma schema, and storage
docs/
  screenshots/  UI references
package.json    Root workspace commands
package-lock.json
README.md
.gitignore
```

## Local setup

Use Node.js 20.19+ or 22.12+. From the repository root:

```bash
npm install
```

Set up the backend environment using the checked-in example file, then add provider credentials locally. Do not commit `.env` files or API keys.

```bash
Copy-Item backend/.env.example backend/.env
npm run db:generate
npm run db:migrate
npm run dev
```

The root scripts also support `npm run dev:frontend`, `npm run dev:backend`, and `npm run build`. Check the Vite and API configuration in `frontend/` and `backend/` if local ports need to change.

## Data and security

Local SQLite data and generated uploads belong in the ignored runtime storage paths. Use a private database and private file storage for any hosted deployment. Keep provider keys in server-side environment variables and review retention requirements before processing real candidate documents.

## Author

<div align="center"><img src="https://avatars.githubusercontent.com/u/359389843?v=4" width="88" alt="Sohail Ahmed GitHub avatar" /><br /><strong>Sohail Ahmed · AI Engineer and Data Scientist</strong><br /><a href="https://sohail.devsil.com">Portfolio</a> · <a href="https://github.com/sohailahmed-bsrh">GitHub</a> · <a href="mailto:sohail.bsrh@gmail.com">Email</a></div>
