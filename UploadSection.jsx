import React, { useState } from "react";
import { Upload, FileText, X } from "lucide-react";

function UploadSection({ onAnalyze, loading }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");

  function handleFile(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;

    if (!/\.(pdf|docx)$/i.test(selected.name)) {
      alert("Please select a PDF or DOCX file.");
      event.target.value = "";
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setFile(selected);
  }

  function handleSubmit() {
    if (!file) return alert("Please upload your resume.");
    if (!jobDescription.trim()) return alert("Please enter a job description.");
    onAnalyze(file, jobDescription);
  }

  return (
    <section className="upload-section">
      <div className="section-heading">
        <h2>Analyze Your Resume</h2>
        <p>Upload your resume and compare it with your target job.</p>
      </div>

      <label className="upload-box">
        <Upload size={35} />
        <h3>Upload Your Resume</h3>
        <p>Click to browse PDF or DOCX files · Maximum 5 MB</p>
        <input type="file" accept=".pdf,.docx" onChange={handleFile} hidden />
      </label>

      {file && (
        <div className="file-info">
          <FileText size={20} />
          <span>{file.name}</span>
          <button type="button" aria-label="Remove selected file" onClick={() => setFile(null)}>
            <X size={18} />
          </button>
        </div>
      )}

      <div className="description-box">
        <label htmlFor="job-description">Job Description</label>
        <textarea
          id="job-description"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          rows="7"
        />
      </div>

      <button className="analyze-button" onClick={handleSubmit} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>
    </section>
  );
}

export default UploadSection;
