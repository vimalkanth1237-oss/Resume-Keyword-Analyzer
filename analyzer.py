import re

SKILLS = [
    "python", "java", "javascript", "c", "c++", "c#",
    "html", "css", "react", "node.js", "flask", "django",
    "sql", "mysql", "postgresql", "mongodb", "sqlite",
    "git", "github", "machine learning", "deep learning",
    "data analysis", "data science", "pandas", "numpy",
    "matplotlib", "tensorflow", "pytorch", "rest api", "api",
    "docker", "aws", "azure", "linux", "communication",
    "teamwork", "problem solving", "leadership", "unit testing",
    "agile", "excel", "power bi", "tableau", " scikit-learn"
]


def extract_skills(text):
    """Find known skills using case-insensitive whole-phrase matching."""
    normalized_text = text.lower()
    found = []

    for skill in SKILLS:
        normalized_skill = skill.strip()
        pattern = r"(?<![a-z0-9+#.])" + re.escape(normalized_skill) + r"(?![a-z0-9+#.])"
        if re.search(pattern, normalized_text):
            found.append(normalized_skill)

    return sorted(set(found))


def analyze_resume(resume_text, job_description):
    resume_skills = extract_skills(resume_text)
    required_skills = extract_skills(job_description)

    matched = [skill for skill in required_skills if skill in resume_skills]
    missing = [skill for skill in required_skills if skill not in resume_skills]

    score = round(len(matched) / len(required_skills) * 100) if required_skills else 0

    suggestions = []
    if missing:
        suggestions.append("Review the missing keywords and include only those that reflect your real skills or experience.")
    if "project" not in resume_text.lower():
        suggestions.append("Consider adding a Projects section with the technologies and outcomes of your work.")
    if "experience" not in resume_text.lower():
        suggestions.append("If applicable, include internships, work experience, or relevant practical experience.")
    if not suggestions:
        suggestions.append("Your resume includes all detected skills from this job description. Review the wording and evidence for each skill.")

    return {
        "score": score,
        "resume_skills": resume_skills,
        "required_skills": required_skills,
        "matched_skills": matched,
        "missing_skills": missing,
        "suggestions": suggestions
    }
