import React from "react";
import { CheckCircle, AlertCircle, Lightbulb } from "lucide-react";
import SkillTags from "./SkillTags";
function Results({ data }) {
  if (!data) return null;

  return (
    <section className="results-section">
      <h2>Analysis Results</h2>

      <div className="score-card">
        <p>Keyword Match Score</p>
        <h2>{data.score}%</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${data.score}%` }} />
        </div>
        <small>{data.matched_skills.length} of {data.required_skills.length} detected job skills matched</small>
      </div>

      <div className="result-card">
        <h3><CheckCircle color="green" size={20} /> Matched Skills</h3>
        <SkillTags skills={data.matched_skills} type="matched" />
      </div>

      <div className="result-card">
        <h3><AlertCircle color="red" size={20} /> Missing Skills</h3>
        <SkillTags skills={data.missing_skills} type="missing" />
      </div>

      <div className="result-card">
        <h3><Lightbulb color="#d69e00" size={20} /> Improvement Suggestions</h3>
        <ul>
          {data.suggestions.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default Results;
