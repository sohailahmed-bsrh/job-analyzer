# Job Analyzer & ATS Resume Optimization Suite

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=flat-square&logo=node.js)](https://nodejs.org/)
[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![NLP Engine](https://img.shields.io/badge/NLP-spaCy%20%7C%20NLTK-blue?style=flat-square)](https://spacy.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

An enterprise-grade Applicant Tracking System (ATS) simulator, resume keyword analyzer, and professional career optimization suite. Parses CV documents against target job descriptions to identify skill gaps, calculate matching scores, and generate customized cover letters.

---

## System Architecture

```mermaid
flowchart TD
    A[PDF / DOCX Resume Upload] --> B[Text Extraction & Section Parser]
    C[Job Description Input] --> D[Keyword & Skill Entity Extraction]
    B & D --> E[Semantic Vector & Token Overlap Engine]
    E --> F[ATS Match Score Calculation]
    E --> G[Skill Gap Analysis & Recommendation Matrix]
    E --> H[Tailored Cover Letter Synthesis]
    F & G & H --> I[Interactive Dashboard & PDF Export]
```

---

## Application Interface Screenshots

<div align="center">
  <table>
    <tr>
      <td width="50%" align="center">
        <img src="SCREENSHOTS/1.png" alt="ATS Analysis Dashboard" width="100%"/>
        <br/><em>ATS Score & Match Overview</em>
      </td>
      <td width="50%" align="center">
        <img src="SCREENSHOTS/2.png" alt="Keyword Extraction" width="100%"/>
        <br/><em>Skill & Keyword Gap Identification</em>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="SCREENSHOTS/3.png" alt="Resume Section Inspector" width="100%"/>
        <br/><em>Parsed Section Structure & Formatting Check</em>
      </td>
      <td width="50%" align="center">
        <img src="SCREENSHOTS/4.png" alt="Cover Letter Generator" width="100%"/>
        <br/><em>Automated Tailored Cover Letter Generator</em>
      </td>
    </tr>
  </table>
</div>

---

## Core Capabilities & Features

- **ATS Compatibility Scoring**: Evaluates resume parsing readiness, structure compliance, font readability, and header hierarchy.
- **Skill Gap Diagnosis**: Classifies required skills into Hard Skills, Soft Skills, Tools, and Certifications, flagging missing competencies.
- **Dynamic Cover Letter Generator**: Synthesizes structured, compelling cover letters matching candidate experience directly to job requirements.
- **Template Gallery**: Preloaded with ATS-friendly, Europass, and Executive resume design templates.

---

## Local Setup & Reproduction

```bash
# Clone the repository
git clone https://github.com/sohailahmed-bsrh/job-analyzer.git
cd job-analyzer

# Install frontend dependencies
cd frontend
npm install

# Run development server
npm run dev
```
---

## Author & Engineering Profile

<div align="center">
  <img src="https://avatars.githubusercontent.com/u/359389843?v=4" width="115" height="115" style="border-radius: 50%; border: 3px solid #0F766E;" alt="Sohail Ahmed"/>
  <br/>
  <h3>Sohail Ahmed</h3>
  <p><strong>AI Engineer | Machine Learning Specialist | Full-Stack AI Developer</strong></p>
  <p>Specialized in predictive analytics, deep neural pipelines, enterprise software, and scalable machine learning systems.</p>

  <p>
    <a href="https://github.com/sohailahmed-bsrh" target="_blank">
      <img src="https://img.shields.io/badge/GitHub-sohailahmed--bsrh-181717?style=flat-square&logo=github" alt="GitHub"/>
    </a>
    <a href="https://sohailahmed-bsrh.github.io/myportfolio/" target="_blank">
      <img src="https://img.shields.io/badge/Portfolio-Live%20Website-0284C7?style=flat-square&logo=google-chrome&logoColor=white" alt="Portfolio"/>
    </a>
    <a href="https://wa.me/923295619719" target="_blank">
      <img src="https://img.shields.io/badge/WhatsApp-%2B92%20329%205619719-25D366?style=flat-square&logo=whatsapp" alt="WhatsApp"/>
    </a>
    <a href="mailto:bsrh.tech@gmail.com">
      <img src="https://img.shields.io/badge/Email-bsrh.tech%40gmail.com-EA4335?style=flat-square&logo=gmail" alt="Email"/>
    </a>
  </p>

  <p>
    <em>Open for collaborative engineering, advanced ML/DL initiatives, and technical leadership roles worldwide.</em>
  </p>
</div>

---

### License
This repository is licensed under the [MIT License](LICENSE) - free for academic, enterprise benchmarking, and commercial deployment.
