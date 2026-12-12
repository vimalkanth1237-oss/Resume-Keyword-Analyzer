import React, { useState } from "react";
import { FileSearch, Sparkles } from "lucide-react";
import Navbar from "./components/Navbar";
import UploadSection from "./components/UploadSection";
import Results from "./components/Results";
import "./App.css";
function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeResume(file, jobDescription) {
    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDescription);

    try {
      const response = await fetch("https://resume-keyword-analyzer-fwv0.onrender.com/analyze", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Navbar />
      <main className="main-container">
        <section className="hero">
          <span className="hero-label"><Sparkles size={14} /> SMART RESUME ANALYSIS</span>
          <h1>Make Your Resume <span>Job-Ready.</span></h1>
          <p>Discover missing keywords, analyze your skills, and compare your resume with your target role.</p>
        </section>

        <UploadSection onAnalyze={analyzeResume} loading={loading} />

        {error && <div className="error-message" role="alert">{error}</div>}
        <Results data={result} />
      </main>
      <footer><FileSearch size={16} /> ResumeIQ © 2026 · Resume Keyword Analyzer</footer>
    </div>
  );
}

export default App;
