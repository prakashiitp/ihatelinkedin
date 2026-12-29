
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Ghost,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

type Stage = 'home' | 'scanning' | 'result' | 'redirecting'
type Status = 'approved' | 'reviewed' | 'shortlisted' | 'matched'

type JobResult = {
  position: string
  experience: string
  salary: string
  location: string
  status: Status
  statusText: string
  headline: string
  subheadline: string
  caption: string
  button: string
  outcomeId: string
}

type Outcome = {
  id: string
  status: Status
  statusText: string
  headline: string
  subheadline: string
  caption: string
  button: string
}

const loadingMessages = [
  'Receiving your application...',
  'Verifying candidate information...',
  'Analyzing your professional profile...',
  'Matching skills with available positions...',
  'Checking your expected salary...',
  'Consulting the hiring manager...',
  'Reviewing eligibility requirements...',
  'Almost done. HR is still deciding...',
  'Finalizing recruitment assessment...',
]

const redirectMessages = [
  'Preparing your next career opportunity...',
  'Contacting LinkedIn headquarters...',
  'Asking recruiters to please reply...',
  'Searching for your work-life balance...',
  'Calculating your chances of getting ghosted...',
  'Making peace with the algorithm...',
  'Accepting our questionable life choices...',
  'Sorry. We are going to hell...',
]

const positions = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'AI / ML Engineer',
  'Product Manager',
  'Cloud Engineer',
  'DevOps Engineer',
  'UI/UX Designer',
]

const experiences = [
  'Fresh graduate',
  '0–1 years',
  '1–2 years',
  '2–3 years',
  '3–5 years',
  '5–7 years',
  '8–12 years',
]

const salaries = [
  '₹4–6 LPA',
  '₹6–9 LPA',
  '₹8–12 LPA',
  '₹12–16 LPA',
  '₹15–20 LPA',
  '₹20–25 LPA',
  'Competitive',
  'Exposure',
]

const locations = [
  'Bangalore, India',
  'Hyderabad, India',
  'Pune, India',
  'Mumbai, India',
  'Gurgaon, India',
  'New Delhi, India',
  'Remote, India',
  'Chennai, India',
  'Noida, India',
  'Everywhere',
]

const outcomes: Outcome[] = [
  {
    id: 'hired',
    status: 'approved',
    statusText: 'OFFER LETTER GENERATED',
    headline: 'Good news.',
    subheadline: "You're hired!",
    caption:
      'Your job search is officially over. Your offer letter is somewhere between HR and your imagination.',
    button: 'Continue to next step',
  },
  {
    id: 'shortlisted',
    status: 'shortlisted',
    statusText: 'SHORTLIST CONFIRMED',
    headline: 'Looking good.',
    subheadline: "You're shortlisted!",
    caption:
      'Your profile made the shortlist. The hiring team is very impressed. Probably.',
    button: 'Continue to next step',
  },
  {
    id: 'verified',
    status: 'approved',
    statusText: 'PROFILE VERIFIED',
    headline: 'All clear.',
    subheadline: "You're verified!",
    caption:
      'Your professional profile passed our highly questionable verification process.',
    button: 'Continue to next step',
  },
  {
    id: 'matched',
    status: 'matched',
    statusText: 'PERFECT MATCH FOUND',
    headline: 'Great news.',
    subheadline: "We've got a match!",
    caption:
      'Your skills and our requirements are finally on the same page. Almost.',
    button: 'See your match',
  },
  {
    id: 'rejected',
    status: 'reviewed',
    statusText: 'APPLICATION REVIEWED',
    headline: 'Bad news.',
    subheadline: 'Not selected.',
    caption:
      'Unfortunately, we decided to move forward with a candidate who has 12 years of experience and was born yesterday.',
    button: 'Find new opportunities',
  },
]

const randomFrom = <T,>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)]

function generateResult(
  selectedRole: string,
  previousId: string | null,
): JobResult {
  const available = outcomes.filter((item) => item.id !== previousId)
  const pool = available.length > 0 ? available : outcomes
  const outcome = randomFrom(pool)

  return {
    position: selectedRole,
    experience: randomFrom(experiences),
    salary: randomFrom(salaries),
    location: randomFrom(locations),
    status: outcome.status,
    statusText: outcome.statusText,
    headline: outcome.headline,
    subheadline: outcome.subheadline,
    caption: outcome.caption,
    button: outcome.button,
    outcomeId: outcome.id,
  }
}

function StatusIcon({ status }: { status: Status }) {
  switch (status) {
    case 'reviewed':
      return <X size={16} />
    case 'shortlisted':
      return <BadgeCheck size={16} />
    case 'approved':
    case 'matched':
    default:
      return <CheckCircle2 size={16} />
  }
}

function App() {
  const [stage, setStage] = useState<Stage>('home')
  const [progress, setProgress] = useState(0)
  const [redirectProgress, setRedirectProgress] = useState(0)
  const [name, setName] = useState('')
  const [role, setRole] = useState('Software Engineer')
  const [showSecret, setShowSecret] = useState(false)
  const [result, setResult] = useState<JobResult | null>(null)

  const previousOutcome = useRef<string | null>(null)

  const messageIndex = Math.min(
    loadingMessages.length - 1,
    Math.floor((progress / 100) * loadingMessages.length),
  )

  const redirectMessageIndex = Math.min(
    redirectMessages.length - 1,
    Math.floor((redirectProgress / 100) * redirectMessages.length),
  )

  // Original application processing.
  useEffect(() => {
    if (stage !== 'scanning') return

    const start = Date.now()
    const duration = 5500
    let transitionTimeout: number | undefined

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start
      const next = Math.min(100, Math.floor((elapsed / duration) * 100))

      setProgress(next)

      if (next >= 100) {
        window.clearInterval(interval)

        transitionTimeout = window.setTimeout(() => {
          setStage('result')
        }, 350)
      }
    }, 50)

    return () => {
      window.clearInterval(interval)

      if (transitionTimeout !== undefined) {
        window.clearTimeout(transitionTimeout)
      }
    }
  }, [stage])

  // Fake loading before the final LinkedIn redirect.
  useEffect(() => {
    if (stage !== 'redirecting') return

    const start = Date.now()
    const duration = 5000

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start
      const next = Math.min(100, Math.floor((elapsed / duration) * 100))

      setRedirectProgress(next)

      if (next >= 100) {
        window.clearInterval(interval)

        window.setTimeout(() => {
          window.location.assign('https://www.linkedin.com/')
        }, 500)
      }
    }, 50)

    return () => window.clearInterval(interval)
  }, [stage])

  const startSearch = () => {
    if (!name.trim() || stage === 'scanning') return

    const newResult = generateResult(role, previousOutcome.current)
    previousOutcome.current = newResult.outcomeId

    setResult(newResult)
    setProgress(0)
    setShowSecret(false)
    setStage('scanning')
  }

  const startRedirect = () => {
    setRedirectProgress(0)
    setStage('redirecting')
  }

  const reset = () => {
    setStage('home')
    setName('')
    setRole('Software Engineer')
    setProgress(0)
    setRedirectProgress(0)
    setResult(null)
    setShowSecret(false)
    previousOutcome.current = null
  }

  return (
    <main className="site-shell">
      <div className="noise" />

      {/* NAVIGATION */}

      <nav className="topbar">
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault()
            reset()
          }}
        >
          <img
            src="/favicon.svg"
            alt="ihatelinkedin"
            className="brand-logo"
          />
          <span>ihatelinkedin</span>
        </a>

        <span className="nav-status">
          <span className="status-dot" />
          ANTI-CORPORATE DEPARTMENT
        </span>

        <span className="nav-version">EST. 2026</span>
      </nav>

      {/* MAIN CONTENT */}

      <div className="main-content">
        <div className="side-note left-note">
          <span>FIG. 001</span>
          <span>THE JOB MARKET</span>
          <span>IS A JOKE.</span>
        </div>

        <section className="hero">
          {/* EYEBROW */}

          <div className="eyebrow">
            <span className="eyebrow-star">✳</span>
            YOUR CAREER DESERVES BETTER
            <span className="eyebrow-line" />
          </div>

          {/* HOME */}

          {stage === 'home' && (
            <div className="content-enter">
              <div className="hero-heading">
                <h1>
                  Find your
                  <br />
                  <span className="scribble">dream job.</span>
                  <span className="tiny-star">✳</span>
                </h1>

                <p className="hero-description">
                  Real opportunities. Real careers.
                  <br />
                  Absolutely questionable requirements.
                </p>
              </div>

              <div className="application-card">
                <div className="card-top">
                  <span>APPLICATION FORM / 001</span>
                  <span>CONFIDENTIAL-ish</span>
                </div>

                <div className="field">
                  <label htmlFor="name">
                    WHAT SHOULD WE CALL YOU?
                  </label>

                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your very professional name"
                    maxLength={50}
                  />
                </div>

                <div className="field">
                  <label htmlFor="role">
                    YOUR DREAM POSITION
                  </label>

                  <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    {positions.map((position) => (
                      <option key={position}>{position}</option>
                    ))}

                    <option>Chief Nap Officer</option>
                  </select>
                </div>

                <button
                  className="primary-button"
                  onClick={startSearch}
                  disabled={!name.trim()}
                >
                  <span>Find me a job</span>
                  <ArrowUpRight size={19} />
                </button>

                <div className="card-foot">
                  <ShieldCheck size={13} />
                  Your data is safe. We have no idea what we're doing.
                </div>
              </div>

              <div className="under-card">
                <span>NO RESUME NEEDED</span>
                <span>NO EXPERIENCE NEEDED</span>
                <span>NO EXPECTATIONS</span>
              </div>
            </div>
          )}

          {/* APPLICATION PROCESSING */}

          {stage === 'scanning' && (
            <div className="process content-enter">
              <div className="scan-icon">
                <Search size={27} />
              </div>

              <span className="section-label">
                APPLICATION IN PROGRESS
              </span>

              <h2>Reviewing your application.</h2>

              <p className="process-message" key={messageIndex}>
                {loadingMessages[messageIndex]}
              </p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="progress-label">
                <span>APPLICATION PROCESSING</span>
                <span>{progress}%</span>
              </div>

              <p className="process-foot">
                Please keep this window open while we process your application.
              </p>
            </div>
          )}

          {/* RESULT */}

          {stage === 'result' && result && (
            <div className="result content-enter">
              <div className={`result-stamp stamp-${result.status}`}>
                <StatusIcon status={result.status} />
                {result.statusText}
              </div>

              <div className="result-emoji">¯\_(ツ)_/¯</div>

              <span className="section-label">
                THE RESULTS ARE IN,{' '}
                {(name.trim() || 'CANDIDATE').toUpperCase()}
              </span>

              <h2>
                {result.headline}
                <br />
                <span className="scribble">{result.subheadline}</span>
              </h2>

              <div className="result-card">
                <div className="result-row">
                  <span>POSITION</span>
                  <strong>{result.position}</strong>
                </div>

                <div className="result-row">
                  <span>EXPERIENCE REQUIRED</span>
                  <strong>{result.experience}</strong>
                </div>

                <div className="result-row">
                  <span>ANNUAL SALARY</span>
                  <strong>{result.salary}</strong>
                </div>

                <div className="result-row">
                  <span>WORK LOCATION</span>
                  <strong>{result.location}</strong>
                </div>
              </div>

              <p className="result-caption">{result.caption}</p>

              {/* EVERY RESULT CTA LEADS TO THE FAKE REDIRECT SCREEN */}

              <button
                className="primary-button"
                onClick={startRedirect}
              >
                <span>{result.button}</span>
                <ArrowUpRight size={19} />
              </button>

              <a
                className="back-button x-follow-link"
                href="https://x.com/prkxh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow 𝕏 @prkxh
                <ArrowUpRight size={15} />
              </a>
            </div>
          )}

          {/* THE FINAL PRANK */}

          {stage === 'redirecting' && (
            <div className="process content-enter">
              <div className="scan-icon">
                <Ghost size={27} />
              </div>

              <span className="section-label">
                FINAL DESTINATION / 001
              </span>

              <h2>
                Sorry.
                <br />
                <span className="scribble">
                  We're going to hell.
                </span>
              </h2>

              <p className="process-message" key={redirectMessageIndex}>
                {redirectMessages[redirectMessageIndex]}
              </p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${redirectProgress}%` }}
                />
              </div>

              <div className="progress-label">
                <span>PREPARING YOUR DESTINY</span>
                <span>{redirectProgress}%</span>
              </div>

              <p className="process-foot">
                There is no turning back now. We warned you.
              </p>
            </div>
          )}
        </section>

        <div className="side-note right-note">
          <Sparkles size={16} />
          <span>TRUST THE</span>
          <span>PROCESS™</span>
          <span className="note-arrow">↙</span>
        </div>
      </div>

      {/* FOOTER */}

      <footer className="footer">
        <span>© 2026 IHATELINKEDIN</span>

        <button
          className="secret-button"
          onClick={() => setShowSecret(!showSecret)}
        >
          {showSecret ? 'CLOSE SECRET' : 'A LITTLE SECRET ↗'}
        </button>

        <span>MADE WITH QUESTIONABLE INTENTIONS.</span>
      </footer>

      {/* SECRET MESSAGE */}

      {showSecret && (
        <div className="secret-note">
          <Ghost size={17} />

          <p>Plot twist: Nobody is hiring. Go drink some water.</p>

          <button
            onClick={() => setShowSecret(false)}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* DECORATIONS */}

      <div className="floating-doodle doodle-one">✳</div>
      <div className="floating-doodle doodle-two">〰</div>
    </main>
  )
}

export default App
