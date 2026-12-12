from io import BytesIO

import fitz
from docx import Document
from flask import Flask, jsonify, request
from flask_cors import CORS

from analyzer import analyze_resume

app = Flask(__name__)
CORS(app)
app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024


def extract_text(uploaded_file):
    filename = (uploaded_file.filename or "").lower()
    file_bytes = uploaded_file.read()

    if filename.endswith(".pdf"):
        with fitz.open(stream=file_bytes, filetype="pdf") as pdf:
            return "\n".join(page.get_text() for page in pdf)

    if filename.endswith(".docx"):
        document = Document(BytesIO(file_bytes))
        paragraphs = [paragraph.text for paragraph in document.paragraphs]
        # Also include text from tables, which are common in resumes.
        for table in document.tables:
            for row in table.rows:
                paragraphs.append(" ".join(cell.text for cell in row.cells))
        return "\n".join(paragraphs)

    raise ValueError("Only PDF and DOCX files are supported.")


@app.get("/")
def home():
    return jsonify({"message": "Resume Keyword Analyzer API is running!"})


@app.post("/analyze")
def analyze():
    if "resume" not in request.files:
        return jsonify({"error": "Please upload a resume."}), 400

    uploaded_file = request.files["resume"]
    job_description = request.form.get("job_description", "").strip()

    if not uploaded_file.filename:
        return jsonify({"error": "No file selected."}), 400

    if not job_description:
        return jsonify({"error": "Please enter a job description."}), 400

    try:
        resume_text = extract_text(uploaded_file)
        if not resume_text.strip():
            return jsonify({
                "error": "No readable text was found. Scanned PDFs need OCR support."
            }), 400

        return jsonify(analyze_resume(resume_text, job_description))

    except ValueError as error:
        return jsonify({"error": str(error)}), 400
    except Exception:
        app.logger.exception("Resume analysis failed")
        return jsonify({"error": "Unable to process this resume. Check that the file is valid."}), 500


@app.errorhandler(413)
def file_too_large(_error):
    return jsonify({"error": "File size must be less than 5 MB."}), 413


if __name__ == "__main__":
    app.run(debug=True, port=5000)
