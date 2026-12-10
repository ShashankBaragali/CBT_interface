// import { useCallback, useEffect, useMemo, useState } from 'react';
// import './App.css';
// import MathText from './components/MathText.jsx';

// function getTestIdFromUrl() {
//   const params = new URLSearchParams(window.location.search);
//   return params.get('testId') || '';
// }

// function setTestIdInUrl(testId) {
//   const url = new URL(window.location.href);
//   if (testId) {
//     url.searchParams.set('testId', testId);
//   } else {
//     url.searchParams.delete('testId');
//   }
//   window.history.replaceState({}, '', url);
// }

// export default function App() {
//   const [tests, setTests] = useState([]);
//   const [selectedTestId, setSelectedTestId] = useState(getTestIdFromUrl);
//   const [report, setReport] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [subjectFilter, setSubjectFilter] = useState('All');
//   const [statusFilter, setStatusFilter] = useState('all');

//   const loadTests = useCallback(async () => {
//     try {
//       const res = await fetch('/api/tests');
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const list = await res.json();
//       if (Array.isArray(list)) {
//         setTests(list);
//       }
//     } catch (err) {
//       console.error('Failed to load test list:', err);
//     }
//   }, []);

//   const loadReport = useCallback(async (testId = selectedTestId) => {
//     setLoading(true);
//     setError('');
//     try {
//       const query = testId ? `?testId=${encodeURIComponent(testId)}` : '';
//       const res = await fetch(`/api/report${query}`);
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const data = await res.json();
//       setReport(data);
//       if (data?.testId && !testId) {
//         setSelectedTestId(String(data.testId));
//       }
//     } catch (err) {
//       setError(err.message || 'Failed to load evaluation report');
//     } finally {
//       setLoading(false);
//     }
//   }, [selectedTestId]);

//   useEffect(() => {
//     loadTests();
//   }, [loadTests]);

//   useEffect(() => {
//     setSubjectFilter('All');
//     setStatusFilter('all');
//     loadReport(selectedTestId);
//   }, [selectedTestId, loadReport]);

//   function handleSelectTest(e) {
//     const nextId = e.target.value;
//     setTestIdInUrl(nextId);
//     setSelectedTestId(nextId);
//   }

//   const subjectTabs = useMemo(() => {
//     const base = ['All', 'Physics', 'Chemistry', 'Mathematics'];
//     if (!report?.subjects) return base;
//     const extra = Object.keys(report.subjects).filter(
//       (k) => !base.includes(k) && report.subjects[k]?.maxMarks > 0
//     );
//     return [...base, ...extra];
//   }, [report]);

//   const filteredQuestions = useMemo(() => {
//     if (!report?.questions) return [];
//     return report.questions.filter((q) => {
//       const matchSub = subjectFilter === 'All' || q.subject === subjectFilter;
//       const matchStatus = statusFilter === 'all' || q.status === statusFilter;
//       return matchSub && matchStatus;
//     });
//   }, [report, subjectFilter, statusFilter]);

//   if (loading) {
//     return <div className="viewer-loading">Calculating scores &amp; loading answer key...</div>;
//   }

//   if (error || !report) {
//     return (
//       <div className="viewer-loading">
//         <div>
//           <p>Could not load report: {error}</p>
//           <button type="button" className="refresh-btn" onClick={() => loadReport(selectedTestId)}>
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="viewer-shell">
//       <header className="viewer-header">
//         <div>
//           <div className="brand-tag">CURIOUS • ANSWER &amp; MARKS VIEWER</div>
//           <h1>{report.title}</h1>
//         </div>

//         <div className="header-controls">
//           <select
//             aria-label="Select Test"
//             className="test-select"
//             value={selectedTestId || report.testId || ''}
//             onChange={handleSelectTest}
//           >
//             {tests.length === 0 && (
//               <option value={selectedTestId || report.testId || ''}>
//                 {report.title}
//               </option>
//             )}
//             {tests.map((t) => (
//               <option key={t._id} value={t._id}>
//                 {t.title} ({t._id})
//               </option>
//             ))}
//           </select>

//           <button
//             type="button"
//             className="refresh-btn"
//             onClick={() => {
//               loadTests();
//               loadReport(selectedTestId);
//             }}
//           >
//             Refresh from MongoDB
//           </button>
//         </div>
//       </header>

//       <section className="summary-grid">
//         <div className="summary-card primary">
//           <span className="label">TOTAL SCORE</span>
//           <strong className="big-score">
//             {report.totalScore} <small>/ {report.maxMarks}</small>
//           </strong>
//           <span className="sub-meta">
//             Correct: {report.counts.correct} • Partial: {report.counts.partial} • Wrong:{' '}
//             {report.counts.wrong} • Unanswered: {report.counts.unanswered}
//           </span>
//         </div>

//         {Object.entries(report.subjects).map(([subName, info]) => (
//           <div key={subName} className="summary-card">
//             <span className="label">{subName.toUpperCase()}</span>
//             <strong className="mid-score">
//               {info.score} <small>/ {info.maxMarks}</small>
//             </strong>
//             <span className="sub-meta">
//               ✓ {info.correct} &nbsp;|&nbsp; ≈ {info.partial} &nbsp;|&nbsp; ✗ {info.wrong}{' '}
//               &nbsp;|&nbsp; — {info.unanswered}
//             </span>
//           </div>
//         ))}
//       </section>

//       <section className="sections-panel">
//         <h2>Section-Wise Score Breakdown</h2>
//         <div className="sections-grid">
//           {report.sections.map((sec) => (
//             <div key={sec.partId} className="section-chip">
//               <span>{sec.partName}</span>
//               <strong>
//                 {sec.score} / {sec.maxMarks}
//               </strong>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="filters-bar">
//         <div className="filter-group">
//           {subjectTabs.map((sub) => (
//             <button
//               key={sub}
//               type="button"
//               className={`pill ${subjectFilter === sub ? 'active' : ''}`}
//               onClick={() => setSubjectFilter(sub)}
//             >
//               {sub}
//             </button>
//           ))}
//         </div>

//         <div className="filter-group">
//           {[
//             ['all', 'All'],
//             ['correct', 'Correct'],
//             ['partial', 'Partial'],
//             ['wrong', 'Wrong'],
//             ['unanswered', 'Unanswered']
//           ].map(([key, label]) => (
//             <button
//               key={key}
//               type="button"
//               className={`pill ${statusFilter === key ? 'active' : ''}`}
//               onClick={() => setStatusFilter(key)}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </section>

//       <main className="questions-list">
//         {filteredQuestions.map((q) => (
//           <article key={q._id} className={`q-card status-${q.status}`}>
//             <div className="q-card-top">
//               <div className="q-badges">
//                 <span className="q-num">Q{q.number}</span>
//                 <span className="q-part">{q.partName}</span>
//                 <span className={`status-badge ${q.status}`}>{q.status.toUpperCase()}</span>
//               </div>
//               <div className="q-marks">
//                 <strong>
//                   {q.earnedMarks > 0 ? `+${q.earnedMarks}` : q.earnedMarks}
//                 </strong>{' '}
//                 / {q.maxMarks} marks
//               </div>
//             </div>

//             <p className="q-prompt">
//               <MathText text={q.prompt} />
//             </p>

//             {q.imageUrl && (
//               <div className="q-img-box">
//                 <img src={q.imageUrl} alt={q.imageAlt || `Question ${q.number}`} />
//               </div>
//             )}

//             {q.options.length > 0 && (
//               <div className="q-options">
//                 {q.options.map((opt) => {
//                   const isCorrect = q.correctAnswer.includes(opt.key);
//                   const isChosen = q.userSolution.includes(opt.key);
//                   return (
//                     <div
//                       key={opt.key}
//                       className={`opt-item ${isCorrect ? 'is-correct' : ''} ${
//                         isChosen ? 'is-chosen' : ''
//                       }`}
//                     >
//                       <span className="opt-key">{opt.key}</span>
//                       <span>
//                         <MathText text={opt.text} />
//                       </span>
//                       <span className="opt-tags">
//                         {isChosen && <em className="tag-your">Your Pick</em>}
//                         {isCorrect && <em className="tag-ans">Answer</em>}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}

//             <div className="answer-footer">
//               <div>
//                 <strong>Your Response:</strong>{' '}
//                 {q.userSolution.length > 0 ? q.userSolution.join(', ') : 'Not Answered'}
//               </div>
//               <div>
//                 <strong>Correct Answer:</strong>{' '}
//                 {q.correctAnswer.length > 0 ? q.correctAnswer.join(', ') : 'N/A'}
//               </div>
//             </div>
//           </article>
//         ))}
//       </main>
//     </div>
//   );
// }






import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import MathText from './components/MathText.jsx';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const UPLOADS_URL = (import.meta.env.UPLOADS || '').replace(/\/+$/, '');
function apiFetch(endpoint, options = {}) {
  return fetch(`${API_URL}${endpoint}`, options);
}

function resolveAssetUrl(url = '') {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  const path = url.startsWith('/') ? url : `/${url}`;
  return `${UPLOADS_URL}${path}`;
}

function getTestIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('testId') || '';
}

function setTestIdInUrl(testId) {
  const url = new URL(window.location.href);
  if (testId) {
    url.searchParams.set('testId', testId);
  } else {
    url.searchParams.delete('testId');
  }
  window.history.replaceState({}, '', url);
}

export default function App() {
  const [tests, setTests] = useState([]);
  const [selectedTestId, setSelectedTestId] = useState(getTestIdFromUrl);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadTests = useCallback(async () => {
    try {
      const res = await apiFetch('/api/tests');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      if (Array.isArray(list)) {
        setTests(list);
      }
    } catch (err) {
      console.error('Failed to load test list:', err);
    }
  }, []);

  const loadReport = useCallback(async (testId = selectedTestId) => {
    setLoading(true);
    setError('');
    try {
      const query = testId ? `?testId=${encodeURIComponent(testId)}` : '';
      const res = await apiFetch(`/api/report${query}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setReport(data);
      if (data?.testId && !testId) {
        setSelectedTestId(String(data.testId));
      }
    } catch (err) {
      setError(err.message || 'Failed to load evaluation report');
    } finally {
      setLoading(false);
    }
  }, [selectedTestId]);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  useEffect(() => {
    setSubjectFilter('All');
    setStatusFilter('all');
    loadReport(selectedTestId);
  }, [selectedTestId, loadReport]);

  function handleSelectTest(e) {
    const nextId = e.target.value;
    setTestIdInUrl(nextId);
    setSelectedTestId(nextId);
  }

  const subjectTabs = useMemo(() => {
    const base = ['All', 'Physics', 'Chemistry', 'Mathematics'];
    if (!report?.subjects) return base;
    const extra = Object.keys(report.subjects).filter(
      (k) => !base.includes(k) && report.subjects[k]?.maxMarks > 0
    );
    return [...base, ...extra];
  }, [report]);

  const filteredQuestions = useMemo(() => {
    if (!report?.questions) return [];
    return report.questions.filter((q) => {
      const matchSub = subjectFilter === 'All' || q.subject === subjectFilter;
      const matchStatus = statusFilter === 'all' || q.status === statusFilter;
      return matchSub && matchStatus;
    });
  }, [report, subjectFilter, statusFilter]);

  if (loading) {
    return <div className="viewer-loading">Calculating scores &amp; loading answer key...</div>;
  }

  if (error || !report) {
    return (
      <div className="viewer-loading">
        <div>
          <p>Could not load report: {error}</p>
          <button type="button" className="refresh-btn" onClick={() => loadReport(selectedTestId)}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="viewer-shell">
      <header className="viewer-header">
        <div>
          <div className="brand-tag">CURIOUS • ANSWER &amp; MARKS VIEWER</div>
          <h1>{report.title}</h1>
        </div>

        <div className="header-controls">
          <select
            aria-label="Select Test"
            className="test-select"
            value={selectedTestId || report.testId || ''}
            onChange={handleSelectTest}
          >
            {tests.length === 0 && (
              <option value={selectedTestId || report.testId || ''}>
                {report.title}
              </option>
            )}
            {tests.map((t) => (
              <option key={t._id} value={t._id}>
                {t.title} ({t._id})
              </option>
            ))}
          </select>

          <button
            type="button"
            className="refresh-btn"
            onClick={() => {
              loadTests();
              loadReport(selectedTestId);
            }}
          >
            Refresh from MongoDB
          </button>
        </div>
      </header>

      <section className="summary-grid">
        <div className="summary-card primary">
          <span className="label">TOTAL SCORE</span>
          <strong className="big-score">
            {report.totalScore} <small>/ {report.maxMarks}</small>
          </strong>
          <span className="sub-meta">
            Correct: {report.counts.correct} • Partial: {report.counts.partial} • Wrong:{' '}
            {report.counts.wrong} • Unanswered: {report.counts.unanswered}
          </span>
        </div>

        {Object.entries(report.subjects).map(([subName, info]) => (
          <div key={subName} className="summary-card">
            <span className="label">{subName.toUpperCase()}</span>
            <strong className="mid-score">
              {info.score} <small>/ {info.maxMarks}</small>
            </strong>
            <span className="sub-meta">
              ✓ {info.correct} &nbsp;|&nbsp; ≈ {info.partial} &nbsp;|&nbsp; ✗ {info.wrong}{' '}
              &nbsp;|&nbsp; — {info.unanswered}
            </span>
          </div>
        ))}
      </section>

      <section className="sections-panel">
        <h2>Section-Wise Score Breakdown</h2>
        <div className="sections-grid">
          {report.sections.map((sec) => (
            <div key={sec.partId} className="section-chip">
              <span>{sec.partName}</span>
              <strong>
                {sec.score} / {sec.maxMarks}
              </strong>
            </div>
          ))}
        </div>
      </section>

      <section className="filters-bar">
        <div className="filter-group">
          {subjectTabs.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`pill ${subjectFilter === sub ? 'active' : ''}`}
              onClick={() => setSubjectFilter(sub)}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="filter-group">
          {[
            ['all', 'All'],
            ['correct', 'Correct'],
            ['partial', 'Partial'],
            ['wrong', 'Wrong'],
            ['unanswered', 'Unanswered']
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`pill ${statusFilter === key ? 'active' : ''}`}
              onClick={() => setStatusFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <main className="questions-list">
        {filteredQuestions.map((q) => (
          <article key={q._id} className={`q-card status-${q.status}`}>
            <div className="q-card-top">
              <div className="q-badges">
                <span className="q-num">Q{q.number}</span>
                <span className="q-part">{q.partName}</span>
                <span className={`status-badge ${q.status}`}>{q.status.toUpperCase()}</span>
              </div>
              <div className="q-marks">
                <strong>
                  {q.earnedMarks > 0 ? `+${q.earnedMarks}` : q.earnedMarks}
                </strong>{' '}
                / {q.maxMarks} marks
              </div>
            </div>

            <p className="q-prompt">
              <MathText text={q.prompt} />
            </p>

            {q.imageUrl && (
              <div className="q-img-box">
                <img
                  src={resolveAssetUrl(q.imageUrl)}
                  alt={q.imageAlt || `Question ${q.number}`}
                />
              </div>
            )}

            {q.options.length > 0 && (
              <div className="q-options">
                {q.options.map((opt) => {
                  const isCorrect = q.correctAnswer.includes(opt.key);
                  const isChosen = q.userSolution.includes(opt.key);
                  return (
                    <div
                      key={opt.key}
                      className={`opt-item ${isCorrect ? 'is-correct' : ''} ${
                        isChosen ? 'is-chosen' : ''
                      }`}
                    >
                      <span className="opt-key">{opt.key}</span>
                      <span>
                        <MathText text={opt.text} />
                      </span>
                      <span className="opt-tags">
                        {isChosen && <em className="tag-your">Your Pick</em>}
                        {isCorrect && <em className="tag-ans">Answer</em>}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="answer-footer">
              <div>
                <strong>Your Response:</strong>{' '}
                {q.userSolution.length > 0 ? q.userSolution.join(', ') : 'Not Answered'}
              </div>
              <div>
                <strong>Correct Answer:</strong>{' '}
                {q.correctAnswer.length > 0 ? q.correctAnswer.join(', ') : 'N/A'}
              </div>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}