import React from "react";

function SkillTags({ skills, type }) {
  if (!skills || skills.length === 0) {
    return <p className="empty-text">No skills found.</p>;
  }

  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <span className={`skill-tag ${type}`} key={skill}>
          {skill}
        </span>
      ))}
    </div>
  );
}

export default SkillTags;