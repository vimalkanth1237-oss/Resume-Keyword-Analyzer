# ResumeIQ — Resume Keyword Analyzer

A beginner-friendly full-stack project built with React, Vite, Flask and Python. Upload a text-based PDF or DOCX resume, paste a job description, and compare detected skills.

## 🚀 Live Demo

Try the application here:

https://resume-keyword-analyzer-w182.netlify.app/

## Project structure

```text
resume-keyword-analyzer/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── UploadSection.jsx
│   │   │   ├── Results.jsx
│   │   │   └── SkillTags.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── app.py
    ├── analyzer.py
    └── requirements.txt
```

## Requirements

- Python 3.10+
- Node.js LTS
- npm

## Run the backend (Windows)

Open a terminal in the project root:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend: [http://127.0.0.1:5000
](https://resume-keyword-analyzer-fwv0.onrender.com/analyze)
## Run the frontend

Open a second terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Notes

- Supported formats: text-based PDF and DOCX.
- Maximum upload size: 5 MB.
- Scanned/image-only PDFs are not OCR-processed in this starter version.
- The score is a simple keyword coverage measure, not an ATS score or prediction of hiring outcomes.
- The skill list in `backend/analyzer.py` is intentionally small and can be expanded.
- Resume files are processed in memory and are not saved by this application.
- This is a learning prototype; add production security, file validation and privacy controls before public deployment.
