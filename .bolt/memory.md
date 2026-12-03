# Project memory

## Product intent & audience

- Personal portfolio website for Vadivelu Lokaiah Thulasiram (Junior AI Research Associate, Python Full Stack & Cloud Developer) — resume-based content.
- Audience: recruiters, hiring managers, hackathon/program reviewers; pages include Skills, Projects, Experience, Education, Certifications.
- Skills page organized into six categories: Programming, Artificial Intelligence, Web Development, Cloud & DevOps, Databases, Tools/Services & Concepts — sourced directly from the resume.

## Brand personality & voice

- Professional, technically credible, early-career ("Hire → Train → Deploy" candidate) tone; emphasizes cloud + AI expertise and continuous learning.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons.
- Skills page uses category card layout; a bottom strip exists but is kept minimal (AI tools like ChatGPT/Gemini) to avoid duplicating category content.
- Strives for distinctive, production-quality design (per global prompt instructions).

## Decisions, constraints & rationale

- Avoid installing extra UI/icon/theme packages unless required (per `.bolt/prompt`).
- Skills data must mirror the resume exactly; resume text is the source of truth for content updates.
- Bottom tag strip trimmed to AI tools only to eliminate duplication with skill category cards.

## Open questions & assumptions

- Contact links (LinkedIn, portfolio, GitHub) in the resume are placeholders; real URLs not yet provided.
- SQLite appears in projects but not the resume's Databases list — was added to Databases category; confirm placement.
- Languages (Tamil, English, Telugu) section not yet reflected on the site.