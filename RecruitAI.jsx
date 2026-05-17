import { useState } from "react";

// ── Design tokens ─────────────────────────────────────────────────────────────
const T = {
  bg:    "#F5F2ED",
  ink:   "#1A1A1A",
  mid:   "#6B6B6B",
  faint: "#E2DED8",
  accent:"#D4450C",
  white: "#FFFFFF",
  pass:  "#2D6A4F",
  warn:  "#B5590A",
  fail:  "#8B1A1A",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #F5F2ED;
    color: #1A1A1A;
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 15px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  .mono { font-family: 'IBM Plex Mono', monospace; }
  nav {
    background: #F5F2ED;
    border-bottom: 1px solid #E2DED8;
    padding: 0 40px;
    height: 56px;
    display: flex;
    align-items: center;
    gap: 32px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo { font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:14px; letter-spacing:0.08em; color:#1A1A1A; }
  .nav-links { display:flex; gap:24px; margin-left:auto; }
  .nav-btn {
    font-size:13px; color:#6B6B6B; cursor:pointer;
    border:none; background:none; font-family:'IBM Plex Sans',sans-serif;
    padding:4px 0; border-bottom:1px solid transparent;
    transition:color 0.15s, border-color 0.15s;
  }
  .nav-btn:hover { color:#1A1A1A; border-bottom-color:#1A1A1A; }
  .nav-btn.on { color:#1A1A1A; border-bottom-color:#1A1A1A; }
  .page { max-width:780px; margin:0 auto; padding:0 24px; }
  .section { padding:64px 0; border-bottom:1px solid #E2DED8; }
  .section:last-of-type { border-bottom:none; }
  .hero-eyebrow {
    font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:600;
    letter-spacing:0.12em; text-transform:uppercase; color:#D4450C;
    margin-bottom:20px; display:flex; align-items:center; gap:10px;
  }
  .hero-eyebrow::before { content:''; display:inline-block; width:20px; height:1px; background:#D4450C; }
  h1 {
    font-family:'IBM Plex Mono',monospace; font-size:clamp(26px,5vw,38px);
    font-weight:700; line-height:1.2; letter-spacing:-0.02em; color:#1A1A1A; margin-bottom:20px;
  }
  .hero-body { font-size:16px; line-height:1.65; color:#6B6B6B; max-width:560px; margin-bottom:36px; }
  .numbers { display:grid; grid-template-columns:repeat(3,1fr); border:1px solid #E2DED8; margin-bottom:0; }
  .n-cell { padding:24px; border-right:1px solid #E2DED8; }
  .n-cell:last-child { border-right:none; }
  .n-val { font-family:'IBM Plex Mono',monospace; font-size:30px; font-weight:700; color:#1A1A1A; line-height:1; margin-bottom:6px; }
  .n-label { font-size:12px; color:#6B6B6B; line-height:1.4; }
  h2 { font-family:'IBM Plex Mono',monospace; font-size:20px; font-weight:700; letter-spacing:-0.01em; margin-bottom:8px; color:#1A1A1A; }
  .sub { font-size:14px; color:#6B6B6B; margin-bottom:40px; line-height:1.5; }
  .pipeline { display:flex; flex-direction:column; }
  .pipe-step { display:grid; grid-template-columns:48px 1fr; border:1px solid #E2DED8; border-bottom:none; }
  .pipe-step:last-child { border-bottom:1px solid #E2DED8; }
  .pipe-num { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:600; color:#D4450C; background:#fff; display:flex; align-items:flex-start; justify-content:center; padding-top:20px; border-right:1px solid #E2DED8; }
  .pipe-body { padding:18px 20px; }
  .pipe-title { font-weight:600; font-size:14px; color:#1A1A1A; margin-bottom:4px; }
  .pipe-desc { font-size:13px; color:#6B6B6B; line-height:1.55; }
  .pipe-tool { font-family:'IBM Plex Mono',monospace; font-size:10px; color:#D4450C; margin-top:8px; letter-spacing:0.05em; }
  .stack-grid { display:grid; grid-template-columns:1fr 1fr; gap:1px; background:#E2DED8; border:1px solid #E2DED8; }
  .stack-cell { background:#F5F2ED; padding:20px 22px; }
  .stack-name { font-family:'IBM Plex Mono',monospace; font-size:13px; font-weight:600; color:#1A1A1A; margin-bottom:4px; }
  .stack-role { font-size:11px; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:#D4450C; margin-bottom:8px; }
  .stack-desc { font-size:12px; color:#6B6B6B; line-height:1.5; }
  .demo-shell { background:#fff; border:1px solid #E2DED8; }
  .demo-bar { background:#1A1A1A; padding:12px 20px; }
  .demo-bar-label { font-family:'IBM Plex Mono',monospace; font-size:11px; color:#666; letter-spacing:0.08em; }
  .demo-body { padding:28px; }
  label { font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:#6B6B6B; display:block; margin-bottom:8px; }
  select, textarea, input {
    width:100%; background:#F5F2ED; border:1px solid #E2DED8;
    color:#1A1A1A; font-family:'IBM Plex Sans',sans-serif; font-size:13px;
    padding:10px 14px; outline:none; transition:border-color 0.15s;
    -webkit-appearance:none; border-radius:0;
  }
  select:focus, textarea:focus, input:focus { border-color:#1A1A1A; }
  textarea { resize:vertical; line-height:1.55; }
  .field { margin-bottom:20px; }
  .jd-preview { margin-top:8px; padding:10px 14px; background:#F5F2ED; border:1px solid #E2DED8; font-size:12px; color:#6B6B6B; line-height:1.55; }
  .cand-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:20px; }
  .cand-btn {
    border:1px solid #E2DED8; padding:12px 14px; cursor:pointer;
    background:#F5F2ED; text-align:left; font-family:'IBM Plex Sans',sans-serif;
    transition:border-color 0.15s, background 0.15s;
  }
  .cand-btn.on { border-color:#1A1A1A; background:#fff; }
  .cand-name { font-size:13px; font-weight:600; color:#1A1A1A; margin-bottom:2px; }
  .cand-preview { font-size:11px; color:#6B6B6B; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .run-btn {
    width:100%; background:#1A1A1A; color:#fff; border:none; padding:14px;
    font-family:'IBM Plex Mono',monospace; font-size:13px; font-weight:600;
    letter-spacing:0.08em; cursor:pointer; transition:background 0.15s; text-transform:uppercase;
  }
  .run-btn:hover { background:#333; }
  .run-btn:disabled { background:#999; cursor:not-allowed; }
  .prog-track { height:2px; background:#E2DED8; margin:16px 0 8px; }
  .prog-fill { height:100%; background:#D4450C; transition:width 0.4s ease; }
  .prog-label { font-family:'IBM Plex Mono',monospace; font-size:11px; color:#6B6B6B; }
  .stats-row { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:#E2DED8; border:1px solid #E2DED8; margin-bottom:24px; }
  .stat-cell { background:#F5F2ED; padding:16px 20px; text-align:center; }
  .stat-val { font-family:'IBM Plex Mono',monospace; font-size:28px; font-weight:700; line-height:1; margin-bottom:4px; }
  .stat-label { font-size:11px; color:#6B6B6B; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; }
  .c-card { border:1px solid #E2DED8; border-left:3px solid; margin-bottom:8px; background:#fff; }
  .c-header { padding:14px 18px; display:flex; align-items:center; gap:16px; cursor:pointer; }
  .c-rank { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:600; color:#6B6B6B; width:24px; flex-shrink:0; }
  .c-name { font-weight:600; font-size:14px; color:#1A1A1A; flex:1; }
  .c-badge { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; padding:3px 8px; border:1px solid; }
  .c-score { font-family:'IBM Plex Mono',monospace; font-size:18px; font-weight:700; min-width:44px; text-align:right; }
  .c-chev { font-size:10px; color:#6B6B6B; margin-left:4px; }
  .c-detail { padding:0 18px 18px; border-top:1px solid #E2DED8; }
  .detail-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:16px; }
  .detail-label { font-size:10px; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; color:#6B6B6B; margin-bottom:10px; }
  .detail-row { display:flex; justify-content:space-between; align-items:center; font-size:12px; margin-bottom:6px; }
  .detail-key { color:#6B6B6B; }
  .detail-val { font-weight:600; color:#1A1A1A; max-width:160px; text-align:right; font-size:11px; }
  .sline { display:flex; align-items:center; gap:10px; margin-bottom:7px; font-size:12px; }
  .sline-key { color:#6B6B6B; width:110px; flex-shrink:0; }
  .strack { flex:1; height:4px; background:#E2DED8; }
  .sfill { height:100%; background:#D4450C; transition:width 0.8s ease; }
  .snum { font-family:'IBM Plex Mono',monospace; font-size:11px; color:#1A1A1A; width:28px; text-align:right; font-weight:600; }
  .skills-row { display:flex; flex-wrap:wrap; gap:6px; margin-top:14px; }
  .skill-tag { font-family:'IBM Plex Mono',monospace; font-size:10px; padding:3px 8px; border:1px solid #E2DED8; color:#6B6B6B; background:#F5F2ED; }
  .ai-summary { margin-top:14px; padding:12px 14px; border-left:2px solid #E2DED8; font-size:13px; color:#6B6B6B; line-height:1.55; font-style:italic; background:#F5F2ED; }
  .action-line { margin-top:12px; font-size:12px; color:#6B6B6B; }
  .action-line strong { color:#1A1A1A; font-style:normal; }
  .disclosure { background:#fff; border:1px solid #E2DED8; padding:24px 28px; margin-top:40px; }
  .disc-label { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; color:#D4450C; margin-bottom:10px; }
  .disclosure p { font-size:13px; color:#6B6B6B; line-height:1.6; }
  .footer { padding:32px 0; display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2DED8; font-size:12px; color:#6B6B6B; }
`;

const JOBS = {
  "Frontend Developer":  "Required: React, JavaScript, TypeScript, CSS, HTML, Git. 1–3 years experience. B.Tech CS or similar.",
  "Data Analyst":        "Required: Python, SQL, Excel, Tableau, statistics. 0–2 years. B.Tech/B.Sc CS, Math, or Statistics.",
  "AI/ML Engineer":      "Required: Python, Machine Learning, TensorFlow or PyTorch, NLP, scikit-learn. 1–3 years. B.Tech CS/AI.",
  "Backend Developer":   "Required: Node.js or Python, REST APIs, SQL, MongoDB, Docker. 1–3 years. B.Tech CS.",
};

const RESUMES = [
  { name:"Aryan Kapoor",  preview:"Frontend · React · DTU 2024",      text:`Aryan Kapoor | aryan.kapoor@email.com\nB.Tech CS, Delhi Technological University, 2024. CGPA 8.7\nSkills: React, JavaScript, TypeScript, CSS, HTML5, Git, Node.js, Redux\nExperience: Frontend Intern Razorpay (6 months) — built UI components, improved load time 40%. Freelance (1 year) — 5 client projects.\nProjects: E-commerce platform (React+Node), real-time chat app. HackDelhi 2023 winner.` },
  { name:"Sneha Sharma",  preview:"Data Analyst · Python · DU 2023",   text:`Sneha Sharma | sneha.s@gmail.com\nB.Sc Mathematics, Miranda House, Delhi University, 2023\nSkills: Python, SQL, Excel, Power BI, Tableau, Pandas, NumPy, Statistics\nExperience: Data Analyst Trainee Deloitte (3 months) — built sales dashboards. Research assistant — cleaned 10k+ row datasets.\nProjects: Google Play Store EDA, IPL match prediction. Google Data Analytics Certificate.` },
  { name:"Ravi Mishra",   preview:"3rd year · design background",       text:`Ravi Mishra | ravimishra99@outlook.com\nPursuing B.Tech, 3rd year.\nSkills: Photoshop, Illustrator, Canva, basic Python, MS Word\nExperience: Designed posters for college fest. Made Instagram reels for a local startup.\nLooking for opportunities in tech.` },
  { name:"Priya Nair",    preview:"AI/ML · NIT Calicut · GATE 847",    text:`Priya Nair | priya.nair@gmail.com\nB.Tech CSE, NIT Calicut, 2023. CGPA 9.1\nSkills: Python, Machine Learning, TensorFlow, PyTorch, NLP, scikit-learn, HuggingFace, Docker, SQL\nExperience: ML Research Intern IIT Bombay (5 months) — published NLP paper. AI Intern Wipro (4 months) — deployed 3 models to production.\nProjects: Contradiction detector (BART-large-MNLI), image classifier 94% accuracy, custom spaCy NER. AIR 847 GATE CS 2024.` },
];

const PIPELINE = [
  { title:"Resume intake",              tool:"n8n + Gmail API",             desc:"Candidates submit via a Google Form or by emailing a shared inbox. n8n watches both in real time — any new submission kicks off the pipeline immediately." },
  { title:"Text extraction and parsing",tool:"Claude API + PyMuPDF",        desc:"The resume file is read (PDF or DOCX), and the raw text is sent to Claude via the Anthropic API. Claude returns clean JSON: name, email, skills, years of experience, education, and previous roles." },
  { title:"Skill matching",             tool:"sentence-transformers / spaCy",desc:"Extracted skills are matched against the job description using keyword overlap and semantic similarity. This catches synonyms — 'ML' and 'Machine Learning' score as equivalent." },
  { title:"Scoring",                    tool:"Custom formula",               desc:"Score = skill match (40%) + experience (30%) + education (20%) + role relevance (10%). Above 75: shortlist. 50–74: manual review. Below 50: auto-reject." },
  { title:"Automated emails",           tool:"n8n + Gmail API",             desc:"n8n sends personalized emails. Shortlisted candidates get an interview invite with a booking link. Rejected candidates get a short thank-you note. Both use the candidate's actual name." },
  { title:"Interview scheduling",       tool:"Google Calendar API",         desc:"Shortlisted candidates pick a slot. Once they confirm, the recruiter's calendar updates automatically and both people get a meeting confirmation." },
  { title:"Dashboard update",           tool:"Google Sheets API",           desc:"Every candidate's name, score, and status are written to a shared Google Sheet in real time. Recruiters see a ranked list. The only manual step left is the final hire decision." },
];

const STACK = [
  { name:"Claude (Anthropic API)", role:"Intelligence",    desc:"Parses resume text into structured data and writes plain-language summaries. No fine-tuned model — just well-written prompts." },
  { name:"n8n",                    role:"Orchestration",   desc:"Open-source automation that connects Gmail, Google Sheets, Calendly, and the Claude API. Self-hostable, no vendor lock-in." },
  { name:"sentence-transformers",  role:"Skill matching",  desc:"Computes semantic similarity between candidate skills and the job description. Handles synonyms that keyword matching misses." },
  { name:"spaCy",                  role:"NLP / NER",       desc:"Extracts names, dates, organizations, and degrees from raw resume text. Runs locally — no API call needed." },
  { name:"Gmail API",              role:"Email",           desc:"Sends outbound emails via real OAuth authentication. Personalized per candidate using parsed name and role." },
  { name:"Google Sheets",          role:"Dashboard",       desc:"The recruiter's live view: a ranked spreadsheet with scores, status flags, and links to each resume." },
];

function statusColor(score) {
  if (score >= 75) return T.pass;
  if (score >= 50) return T.warn;
  return T.fail;
}
function statusLabel(score) {
  if (score >= 75) return "Shortlisted";
  if (score >= 50) return "Review";
  return "Rejected";
}

function CandidateCard({ result, rank }) {
  const [open, setOpen] = useState(false);
  const col = statusColor(result.score);

  return (
    <div className="c-card" style={{ borderLeftColor: col }}>
      <div className="c-header" onClick={() => setOpen(o => !o)}>
        <span className="c-rank mono">#{rank}</span>
        <span className="c-name">{result.name}</span>
        <span className="c-badge" style={{ color: col, borderColor: col }}>{statusLabel(result.score)}</span>
        <span className="c-score" style={{ color: col }}>{result.score}</span>
        <span className="c-chev">{open ? "▲" : "▼"}</span>
      </div>

      {open && (
        <div className="c-detail">
          <div className="detail-grid">
            <div>
              <div className="detail-label">Extracted info</div>
              {[["Email", result.parsed?.email], ["Experience", result.parsed?.experience], ["Education", result.parsed?.education]]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div className="detail-row" key={k}>
                    <span className="detail-key">{k}</span>
                    <span className="detail-val">{v}</span>
                  </div>
                ))}
            </div>
            <div>
              <div className="detail-label">Score breakdown</div>
              {result.breakdown && Object.entries(result.breakdown).map(([k, v]) => (
                <div className="sline" key={k}>
                  <span className="sline-key">{k}</span>
                  <div className="strack"><div className="sfill" style={{ width: `${v}%` }} /></div>
                  <span className="snum">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {result.parsed?.skills?.length > 0 && (
            <div className="skills-row">
              {result.parsed.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          )}
          {result.summary && <div className="ai-summary">{result.summary}</div>}
          {result.action  && <div className="action-line"><strong>Next action:</strong> {result.action}</div>}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tab,    setTab]    = useState("how-it-works");
  const [job,    setJob]    = useState("Frontend Developer");
  const [cands,  setCands]  = useState(RESUMES.map(r => ({ ...r, on: true })));
  const [cName,  setCName]  = useState("");
  const [cText,  setCText]  = useState("");
  const [results,setResults]= useState([]);
  const [loading,setLoading]= useState(false);
  const [prog,   setProg]   = useState({ n: 0, total: 0, name: "" });
  const [err,    setErr]    = useState("");

  const toggleCand = i => setCands(p => p.map((c, idx) => idx === i ? { ...c, on: !c.on } : c));

  const run = async () => {
    const pool = [...cands.filter(c => c.on), ...(cName && cText ? [{ name: cName, text: cText }] : [])];
    if (!pool.length) { setErr("Select at least one candidate."); return; }
    setErr(""); setResults([]); setLoading(true);
    const out = [];

    for (let i = 0; i < pool.length; i++) {
      const r = pool[i];
      setProg({ n: i + 1, total: pool.length, name: r.name });
      try {
        const res  = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{ role: "user", content:
              `You are a recruitment screener. Evaluate the resume against the job description.
Return ONLY a JSON object — no markdown, no backticks, no preamble.

JOB: ${job}
JOB DESCRIPTION: ${JOBS[job]}

RESUME:
${r.text}

Required JSON:
{
  "name": string,
  "email": string or null,
  "experience": string,
  "education": string,
  "skills": string[],
  "breakdown": { "Skill Match": int, "Experience": int, "Education": int, "Role Relevance": int },
  "score": int 0-100,
  "summary": "2 plain sentences. No hype words.",
  "action": string
}` }]
          })
        });
        const data   = await res.json();
        const raw    = data.content?.find(c => c.type === "text")?.text ?? "{}";
        const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
        const score  = parsed.score ?? Math.round(
          (parsed.breakdown?.["Skill Match"]    ?? 0) * 0.4 +
          (parsed.breakdown?.["Experience"]     ?? 0) * 0.3 +
          (parsed.breakdown?.["Education"]      ?? 0) * 0.2 +
          (parsed.breakdown?.["Role Relevance"] ?? 0) * 0.1
        );
        out.push({ ...parsed, score, name: r.name });
      } catch {
        out.push({ name: r.name, score: 0, summary: "Could not parse — flag for manual review.", action: "Manual review", breakdown: {} });
      }
    }

    out.sort((a, b) => b.score - a.score);
    setResults(out);
    setLoading(false);
    setProg({ n: 0, total: 0, name: "" });
  };

  const pct        = prog.total ? Math.round((prog.n / prog.total) * 100) : 0;
  const shortlisted= results.filter(r => r.score >= 75).length;
  const review     = results.filter(r => r.score >= 50 && r.score < 75).length;
  const rejected   = results.filter(r => r.score < 50).length;

  return (
    <>
      <style>{css}</style>

      <nav>
        <div className="nav-logo">RECRUITAI</div>
        <div className="nav-links">
          {[["how-it-works","How it works"],["stack","Stack"],["demo","Live demo"]].map(([key,label]) => (
            <button key={key} className={`nav-btn${tab===key?" on":""}`} onClick={() => setTab(key)}>{label}</button>
          ))}
        </div>
      </nav>

      <div className="page">

        {/* Hero — always visible */}
        <div className="section">
          <div className="hero-eyebrow">Option 3 — AI Automation Idea</div>
          <h1>Recruitment screening,<br/>without the manual work.</h1>
          <p className="hero-body">
            Most HR teams spend hours reading resumes before a single qualified candidate gets a call.
            RecruitAI reads every resume, scores it against your job description, and emails candidates
            automatically — in under five minutes per batch, regardless of volume.
          </p>
          <div className="numbers">
            <div className="n-cell">
              <div className="n-val mono">250+</div>
              <div className="n-label">Resumes a typical job posting receives</div>
            </div>
            <div className="n-cell">
              <div className="n-val mono">&lt;5 min</div>
              <div className="n-label">To screen a full batch with this system</div>
            </div>
            <div className="n-cell">
              <div className="n-val mono">1</div>
              <div className="n-label">Decision that stays human: the final hire</div>
            </div>
          </div>
        </div>

        {/* How it works */}
        {tab === "how-it-works" && (
          <div className="section">
            <h2>How the pipeline works</h2>
            <p className="sub">Seven steps from incoming resume to ranked shortlist. No human involved until step seven.</p>
            <div className="pipeline">
              {PIPELINE.map((s, i) => (
                <div key={i} className="pipe-step">
                  <div className="pipe-num mono">{String(i+1).padStart(2,"0")}</div>
                  <div className="pipe-body">
                    <div className="pipe-title">{s.title}</div>
                    <div className="pipe-desc">{s.desc}</div>
                    <div className="pipe-tool">{s.tool}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stack */}
        {tab === "stack" && (
          <div className="section">
            <h2>What it's built on</h2>
            <p className="sub">No proprietary platform. Every tool here is either open-source or has a free tier.</p>
            <div className="stack-grid">
              {STACK.map((s, i) => (
                <div key={i} className="stack-cell">
                  <div className="stack-name">{s.name}</div>
                  <div className="stack-role">{s.role}</div>
                  <div className="stack-desc">{s.desc}</div>
                </div>
              ))}
            </div>
            <div className="disclosure">
              <div className="disc-label">AI usage disclosure</div>
              <p>Claude was used to draft sections of this document and brainstorm edge cases. ChatGPT was used to compare automation tools. All architecture decisions, the scoring formula, tool selection, and system design are my own. The live demo calls the Anthropic API directly and was written by me.</p>
            </div>
          </div>
        )}

        {/* Live demo */}
        {tab === "demo" && (
          <div className="section">
            <h2>Live screening demo</h2>
            <p className="sub">This calls the real Anthropic API. Pick a job, select some resumes, and run the pipeline. Results are scored the same way the full system works.</p>

            <div className="demo-shell">
              <div className="demo-bar">
                <span className="demo-bar-label mono">RECRUITAI / PIPELINE / RUN</span>
              </div>
              <div className="demo-body">

                <div className="field">
                  <label>Job role</label>
                  <select value={job} onChange={e => setJob(e.target.value)}>
                    {Object.keys(JOBS).map(j => <option key={j}>{j}</option>)}
                  </select>
                  <div className="jd-preview">{JOBS[job]}</div>
                </div>

                <div className="field">
                  <label>Candidate pool — click to toggle</label>
                  <div className="cand-grid">
                    {cands.map((c, i) => (
                      <button key={i} className={`cand-btn${c.on?" on":""}`} onClick={() => toggleCand(i)}>
                        <div className="cand-name">{c.name}</div>
                        <div className="cand-preview">{c.preview}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>Add a resume manually (optional)</label>
                  <input placeholder="Candidate name" value={cName} onChange={e => setCName(e.target.value)} style={{ marginBottom: 8 }} />
                  <textarea placeholder="Paste resume text here…" rows={5} value={cText} onChange={e => setCText(e.target.value)} />
                </div>

                {err && <div style={{ color: T.fail, fontSize: 12, marginBottom: 12 }}>{err}</div>}

                <button className="run-btn" onClick={run} disabled={loading}>
                  {loading ? `Processing ${prog.name}…` : "Run screening pipeline"}
                </button>

                {loading && (
                  <div style={{ marginTop: 16 }}>
                    <div className="prog-track"><div className="prog-fill" style={{ width: `${pct}%` }} /></div>
                    <div className="prog-label">{prog.n} of {prog.total} candidates screened</div>
                  </div>
                )}

                {results.length > 0 && (
                  <div style={{ marginTop: 32 }}>
                    <div className="stats-row">
                      {[{val:shortlisted,label:"Shortlisted",col:T.pass},{val:review,label:"Review",col:T.warn},{val:rejected,label:"Rejected",col:T.fail}]
                        .map(({val,label,col}) => (
                          <div key={label} className="stat-cell">
                            <div className="stat-val" style={{ color:col }}>{val}</div>
                            <div className="stat-label">{label}</div>
                          </div>
                        ))}
                    </div>
                    <div style={{ fontSize:11, color:T.mid, fontWeight:600, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:12 }}>
                      Ranked results — {results.length} candidates
                    </div>
                    {results.map((r, i) => <CandidateCard key={i} result={r} rank={i+1} />)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="footer">
          <span className="mono" style={{ fontSize: 11 }}>SaharshVerma_JrAIAuto_SuPrazo</span>
          <span>Suprazo Technologies — Internship Assessment</span>
        </div>

      </div>
    </>
  );
}
