// import { useEffect, useMemo, useState } from 'react';
// import './App.css';
// import MathText from './components/MathText.jsx';

//     const INITIAL_SECONDS = 30 * 60;

// function formatTime(totalSeconds) {
//     const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
//     const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
//     const secs = String(totalSeconds % 60).padStart(2, '0');
//     return `${hrs} : ${mins} : ${secs}`;
// }

// export default function App() {
//   const [problems, setProblems] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [numericDraft, setNumericDraft] = useState('');
//   const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
//   const [loading, setLoading] = useState(true);
//   const [testStarted, setTestStarted] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [modal, setModal] = useState(null);
//   const [testConfig, setTestConfig] = useState({
//       title: 'Curious CBT System',
//       durationSeconds: 30 * 60,
//       parts: []
//     });
//   const isExamActive = testStarted && !submitted && !loading && problems.length > 0;

//   useEffect(() => {
//     async function fetchInitialData() {
//       try {
//         const [probsRes, cfgRes] = await Promise.all([
//           apiFetch('/api/problems'),
//           apiFetch('/api/test-config')
          
//         ]);
//         const data = await probsRes.json();
//         const cfg = await cfgRes.json();

//         setProblems(data);
//         setTestConfig(cfg);
//         setSecondsLeft(cfg.durationSeconds ?? 30 * 60);

//         if (data.length > 0) {
//           setNumericDraft(data[0].type === 'numerical' ? (data[0].solution[0] ?? '') : '');
//         }
//       } catch (err) {
//         console.error('Failed to load initial CBT data:', err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchInitialData();
//   }, []);

//   // Warn before page reload or tab close while test is active
//   useEffect(() => {
//     if (!isExamActive) return;

//     function handleBeforeUnload(e) {
//       e.preventDefault();
//       e.returnValue = '';
//       return '';
//     }

//     function handleKeyDown(e) {
//       const isReloadKey =
//         e.key === 'F5' ||
//         ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r');

//       if (isReloadKey) {
//         e.preventDefault();
//       }
//     }

//     window.addEventListener('beforeunload', handleBeforeUnload);
//     window.addEventListener('keydown', handleKeyDown);

//     return () => {
//       window.removeEventListener('beforeunload', handleBeforeUnload);
//       window.removeEventListener('keydown', handleKeyDown);
//     };
//   }, [isExamActive]);

//   // 1-second countdown only runs after clicking Start
//   useEffect(() => {
//     if (!isExamActive) return;

//     if (secondsLeft <= 0) {
//       setModal(null);
//       setSubmitted(true);
//       return;
//     }

//     const id = setTimeout(() => {
//       setSecondsLeft(secondsLeft - 1);
//     }, 1000);

//     return () => clearTimeout(id);
//   }, [isExamActive, secondsLeft]);

//   const currentProblem = problems[currentIndex];

//   useEffect(() => {
//     if (!currentProblem) return;
//     setNumericDraft(currentProblem.type === 'numerical' ? (currentProblem.solution[0] ?? '') : '');
//   }, [currentIndex, currentProblem?._id, currentProblem?.type]);

//   const groupedParts = useMemo(() => {
//     if (!testConfig.parts || testConfig.parts.length === 0) {
//       return [{ id: 'all', name: 'All Questions', items: problems.map((p, idx) => ({ p, idx })) }];
//     }

//     let cursor = 0;
//     return testConfig.parts.map((part) => {
//       const slice = problems.slice(cursor, cursor + part.questionCount).map((p, offset) => ({
//         p,
//         idx: cursor + offset
//       }));
//       cursor += part.questionCount;
//       return { ...part, items: slice };
//     });
//   }, [problems, testConfig.parts]);
//   async function syncProblem(problemId, patch) {
//     setProblems((prev) =>
//       prev.map((p) => (p._id === problemId ? { ...p, ...patch } : p))
//     );
//     try {
//       const res = await apiFetch(`/api/problems/${problemId}`, {
//         method: 'PATCH',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(patch)
//       });
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const updated = await res.json();
//       setProblems((prev) =>
//         prev.map((p) => {
//           if (p._id !== problemId) return p;
//           return {
//             ...p,
//             ...updated,
//             solution: patch.solution !== undefined ? patch.solution : updated.solution,
//             answered: patch.answered !== undefined ? patch.answered : updated.answered,
//             marked: patch.marked !== undefined ? patch.marked : updated.marked
//           };
//         })
//       );
//       return updated;
//     } catch (err) {
//       console.error('Failed to update MongoDB:', err);
//       return null;
//     }
//   }

//   const stats = useMemo(() => {
//     const total = problems.length;
//     const visited = problems.filter((p) => p.visited).length;
//     const answered = problems.filter((p) => p.answered).length;
//     const marked = problems.filter((p) => p.marked.length > 0).length;
//     return { total, visited, answered, marked };
//   }, [problems]);

//   function handleStartTest() {
//     setSubmitted(false);
//     setModal(null);
//     setTestStarted(true);
//     setCurrentIndex(0);
//     setSecondsLeft(testConfig.durationSeconds);

//     const first = problems[0];
//     if (first && !first.visited) {
//       syncProblem(first._id, { visited: true });
//     }
//   }

//   function goToQuestion(index) {
//     if (index < 0 || index >= problems.length) return;
//     const target = problems[index];
//     setCurrentIndex(index);
//     if (target && !target.visited) {
//       syncProblem(target._id, { visited: true });
//     }
//   }

//   function handleSelectOption(optionKey) {
//     if (!currentProblem) return;

//     let nextSolution;
//     if (currentProblem.allowMultiple) {
//       const exists = currentProblem.solution.includes(optionKey);
//       nextSolution = exists
//         ? currentProblem.solution.filter((k) => k !== optionKey)
//         : [...currentProblem.solution, optionKey];
//     } else {
//       nextSolution = [optionKey];
//     }

//     syncProblem(currentProblem._id, {
//       solution: nextSolution,
//       visited: true
//     });
//   }

//   function handleNumericChange(e) {
//     const raw = e.target.value;
//     if (/^-?\d*\.?\d*$/.test(raw)) {
//       setNumericDraft(raw);
//     }
//   }

//   async function handleSaveAndNext() {
//     if (!currentProblem) return;

//     const patch =
//       currentProblem.type === 'numerical'
//         ? (() => {
//             const trimmed = numericDraft.trim();
//             const nextSolution = trimmed !== '' ? [trimmed] : [];
//             return {
//               solution: nextSolution,
//               answered: nextSolution.length > 0,
//               visited: true
//             };
//           })()
//         : {
//             answered: currentProblem.solution.length > 0,
//             visited: true
//           };

//     await syncProblem(currentProblem._id, patch);

//     if (currentIndex + 1 < problems.length) {
//       goToQuestion(currentIndex + 1);
//     }
//   }

//   function handleClearResponse() {
//     if (!currentProblem) return;
//     setNumericDraft('');
//     syncProblem(currentProblem._id, {
//       solution: [],
//       answered: false
//     });
//   }

//   function handleToggleBookmark() {
//     if (!currentProblem) return;
//     const isMarked = currentProblem.marked.includes('review');
//     syncProblem(currentProblem._id, {
//       marked: isMarked ? [] : ['review'],
//       visited: true
//     });
//   }

//   async function handleResetAndReturnToStart() {
//     const res = await apiFetch('/api/problems/reset', { method: 'POST' });
//     const fresh = await res.json();
//     setProblems(fresh);
//     setCurrentIndex(0);
//     setNumericDraft('');
//     setSecondsLeft(testConfig.durationSeconds);
//     setSubmitted(false);
//     setTestStarted(false);
//     setModal(null);
//   }

//   function getPaletteClass(problem, idx) {
//     const classes = ['q-tile'];
//     if (idx === currentIndex) classes.push('active');
//     if (problem.marked.length > 0) classes.push('marked');
//     else if (problem.answered) classes.push('answered');
//     else if (problem.visited) classes.push('not-answered');
//     return classes.join(' ');
//   }

//   if (loading) return <div className="loading-screen">Loading Curious CBT Interface...</div>;
//   if (!currentProblem) {
//     return <div className="loading-screen">No problems found in MongoDB. Run `npm run seed`.</div>;
//   }

//   if (!testStarted) {
//     return (
//       <div className="start-shell">
//         <div className="start-card">
//           <div className="brand-logo">
//             <span className="logo-main">Curious</span>
//             <span className="logo-sub">CBT ENGINE</span>
//           </div>

//           <h2>Test Instructions</h2>
//           <p className="start-subtitle">
//             Read the instructions below carefully before starting your session.
//           </p>

//           <ul className="instructions-list">
//             <li>The test consists of total <strong>{problems.length}</strong> questions. </li>
//             <li>This question paper has 2 parts. <strong>Part-I</strong> is Physics and <strong>Part-II</strong> is Mathematics.</li>
//             {/* <li></li> */}
//             <li>Both <strong>Parts</strong> are further divided into <strong>Three Sections: Section-A, Section-B & Section-C</strong>.</li>
//             <li><strong>Section - A (01 - 06 & 19 - 24) :</strong> Each question has <strong>FOUR</strong> options and <strong>ONE OR MORE</strong> is (are) correct. 
//               <ul>

//               <li><strong>FULL MARKS: +4</strong>.</li>
//               <li><strong>Partial Marks: +1 per OPTION</strong>.</li>
//               <li><strong>Zero Marks: 0</strong>.</li>
//               <li><strong>Negative Marks: -2</strong>.</li>
//               </ul>
//               </li>

//             <li><strong>Section - B (07 - 10 & 25 - 28) :</strong> Each question is Matching List Type. Only <strong>ONE</strong> of the <strong>FOUR</strong> provided options are correct.
//               <ul>
//                 <li><strong>Full Marks: +3</strong>.</li>
//                 <li><strong>Zero Marks: 0</strong>.</li>
//                 <li><strong>Negative Marks: -1</strong>.</li>
//               </ul>
//             </li>
//             <li><strong>Section - C (11 - 18 & 29 - 36) : </strong> The answer to each question is a <strong>NUMERICAL VALUE</strong>.
//               <ul>
//                 <li><strong>Full Marks: +3</strong>.</li>
//                 <li><strong>Zero Marks: 0</strong>.</li>
//               </ul>
//             </li>
//             <li>Duration: <strong>{formatTime(testConfig.durationSeconds)}</strong>. The test auto-submits when the timer hits zero.</li>
//             <li>Click <strong>Save and Next</strong> to save your response to MongoDB. Use <strong>Clear Response</strong> to empty your answer or <strong>Bookmark</strong> to flag for review.</li>
//             <li>Avoid reloading or closing the tab once the test starts; the browser will warn you.</li>
//           </ul>

//           <button
//             type="button"
//             className="btn-save start-btn"
//             onClick={handleStartTest}
//           >
//             Start Test
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (submitted) {
//     return (
//       <div className="thankyou-shell">
//         <div className="thankyou-card">
//           <div className="brand-logo">
//             <span className="logo-main">Curious</span>
//             <span className="logo-sub">CBT ENGINE</span>
//           </div>
//           <h2>Thank you for completing the test!</h2>
//           <p className="thankyou-sub">
//             Your responses have been recorded in Curious.
//           </p>

//           <div className="thankyou-stats">
//             <div className="stat-box">
//               <strong>{stats.answered}</strong>
//               <span>Answered</span>
//             </div>
//             <div className="stat-box">
//               <strong>{stats.marked}</strong>
//               <span>Marked</span>
//             </div>
//             <div className="stat-box">
//               <strong>{stats.total - stats.answered}</strong>
//               <span>Unanswered</span>
//             </div>
//           </div>

//           {/* <button
//             type="button"
//             className="btn-submit"
//             onClick={handleResetAndReturnToStart}
//           >
//             Back to Instructions
//           </button> */}
//         </div>
//       </div>
//     );
//   }

//   const isBookmarked = currentProblem.marked.includes('review');
//   const badgeLabel =
//     currentProblem.type === 'numerical'
//       ? 'NUMERICAL'
//       : currentProblem.allowMultiple
//       ? 'MULTI-CORRECT (MSQ)'
//       : 'SINGLE CHOICE (MCQ)';

//   return (
//     <div className="cbt-shell">
//       <header className="topbar">
//         <div className="brand-group">
//           <div className="brand-logo">
//             <span className="logo-main">Curious</span>
//             <span className="logo-sub">CBT ENGINE</span>
//           </div>
//           <div className="test-meta">
//             <h1>{testConfig.title}</h1>
//             {/* <p>
//               Question {currentProblem.number} of {stats.total}
//             </p> */}
//           </div>
//         </div>

//         <div className="header-actions">
//           {/* <button
//             className="btn-exit"
//             onClick={handleResetAndReturnToStart}
//             title="Exit and Reset Test"
//           >
//             Exit
//           </button> */}
//           <button className="btn-submit" onClick={() => setModal('review')}>
//             Review and Submit <span>&rarr;</span>
//           </button>
//         </div>
//       </header>

//       <main className="workspace">
//         <aside className="card sidebar-left">
//           <div className="parts-list">
//             {groupedParts.map((part) => (
//               <div key={part.id} className="part-section">
//                 <div className="part-title">
//                   <span>{part.name}</span>
//                 </div>
//                 <div className="question-grid">
//                   {part.items.map(({ p, idx }) => (
//                     <button
//                       key={p._id}
//                       className={getPaletteClass(p, idx)}
//                       onClick={() => goToQuestion(idx)}
//                     >
//                       {p.number}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="legend">
//             <div className="legend-title">LEGEND</div>
//             <div className="legend-item">
//               <span className="dot answered"></span> Answered
//             </div>
//             <div className="legend-item">
//               <span className="dot marked"></span> Marked for Review
//             </div>
//             <div className="legend-item">
//               <span className="dot not-answered"></span> Not Answered
//             </div>
//             <div className="legend-item">
//               <span className="dot not-visited"></span> Not Visited
//             </div>
//           </div>
//         </aside>

//         <section className="center-column">
//           <div className="card question-card">
//             <div className="question-meta-row">
//               <div className="question-label">QUESTION {currentProblem.number}</div>
//               <span className="type-badge">{badgeLabel}</span>
//             </div>

//             <div className="question-prompt">
//               <MathText text={currentProblem.prompt} />
//             </div>

//             {currentProblem.imageUrl && (
//               <div className="problem-image-wrap">
//                 <img
//                   src={currentProblem.imageUrl}
//                   alt={currentProblem.imageAlt || `Question ${currentProblem.number}`}
//                   className="problem-image"
//                 />
//               </div>
//             )}

//             {currentProblem.type === 'numerical' ? (
//               <div className="numerical-box">
//                 <label htmlFor="num-answer" className="numerical-label">
//                   Enter Numerical Answer
//                 </label>
//                 <input
//                   id="num-answer"
//                   type="text"
//                   inputMode="decimal"
//                   className="numerical-input"
//                   placeholder="Type value (e.g., 72 or -3.5)"
//                   value={numericDraft}
//                   onChange={handleNumericChange}
//                 />
//               </div>
//             ) : (
//               <div className="options-list">
//                 {currentProblem.options.map((opt) => {
//                   const selected = currentProblem.solution.includes(opt.key);
//                   return (
//                     <button
//                       key={opt.key}
//                       type="button"
//                       className={`option-row ${selected ? 'selected' : ''}`}
//                       onClick={() => handleSelectOption(opt.key)}
//                     >
//                       <span className="option-badge">{opt.key}</span>
//                       <span className="option-text">
//                         <MathText text={opt.text} />
//                       </span>
//                       {currentProblem.allowMultiple && (
//                         <span className="multi-check">{selected ? '✓' : ''}</span>
//                       )}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//           <div className="card action-bar">
//             <button
//               type="button"
//               className={`btn-secondary ${isBookmarked ? 'bookmarked' : ''}`}
//               onClick={handleToggleBookmark}
//             >
//               {isBookmarked ? 'Bookmarked' : 'Bookmark'}
//             </button>

//             <div className="action-right">
//               <button
//                 type="button"
//                 className="btn-secondary"
//                 onClick={handleClearResponse}
//               >
//                 Clear Response
//               </button>
//               <button
//                 type="button"
//                 className="btn-save"
//                 onClick={handleSaveAndNext}
//               >
//                 Save and Next
//               </button>
//             </div>
//           </div>
//         </section>

//         <aside className="sidebar-right">
//           <div className="timer-card">
//             <div className="timer-digits">{formatTime(secondsLeft)}</div>
//             <div className="timer-caption">TIME REMAINING</div>
//           </div>

//           <div className="card overview-card">
//             <div className="overview-title">OVERVIEW</div>
//             <div className="overview-row">
//               <span>Total Questions</span>
//               <strong>{stats.total}</strong>
//             </div>
//             <div className="overview-row">
//               <span>Visited</span>
//               <strong>{stats.visited}</strong>
//             </div>
//             <div className="overview-row">
//               <span>Answered</span>
//               <strong>{stats.answered}</strong>
//             </div>
//             <div className="overview-row">
//               <span>Marked for Review</span>
//               <strong>{stats.marked}</strong>
//             </div>
//           </div>

//           <button
//             type="button"
//             className="card instructions-btn"
//             onClick={() => setModal('instructions')}
//           >
//             Read Instructions
//           </button>
//         </aside>
//       </main>

//       {modal && (
//         <div className="modal-backdrop" onClick={() => setModal(null)}>
//           <div className="modal-card" onClick={(e) => e.stopPropagation()}>
//             {modal === 'instructions' && (
//               <>
//                 <h2>Curious CBT Instructions</h2>
//                 {/* <ul>
//                   <li>Single-choice MCQs select one option; Multi-Correct (MSQ) lets you toggle multiple options.</li>
//                   <li>Numerical questions accept integer or decimal numbers.</li>
//                   <li>Click <strong>Save and Next</strong> to save your answer state to MongoDB.</li>
//                 </ul> */}

//           <ul className="instructions-list">
//             <li>The test consists of total <strong>{problems.length}</strong> questions. </li>
//             <li>This question paper has 2 parts. <strong>Part-I</strong> is Physics and <strong>Part-II</strong> is Mathematics.</li>
//             <li>Both <strong>Parts</strong> are further divided into <strong>Three Sections: Section-A, Section-B & Section-C</strong>.</li>
//             <li><strong>Section - A (01 - 06 & 19 - 24) :</strong> Each question has <strong>FOUR</strong> options and <strong>ONE OR MORE</strong> is (are) correct. 
//               <ul>

//               <li><strong>FULL MARKS: +4</strong>.</li>
//               <li><strong>Partial Marks: +1 per OPTION</strong>.</li>
//               <li><strong>Zero Marks: 0</strong>.</li>
//               <li><strong>Negative Marks: -2</strong>.</li>
//               </ul>
//               </li>

//             <li><strong>Section - B (07 - 10 & 25 - 28) :</strong> Each question is Matching List Type. Only <strong>ONE</strong> of the <strong>FOUR</strong> provided options are correct.
//               <ul>
//                 <li><strong>Full Marks: +3</strong>.</li>
//                 <li><strong>Zero Marks: 0</strong>.</li>
//                 <li><strong>Negative Marks: -1</strong>.</li>
//               </ul>
//             </li>
//             <li><strong>Section - C (11 - 18 & 29 - 36) : </strong> The answer to each question is a <strong>NUMERICAL VALUE</strong>.
//               <ul>
//                 <li><strong>Full Marks: +3</strong>.</li>
//                 <li><strong>Zero Marks: 0</strong>.</li>
//               </ul>
//             </li>
//             <li>Click <strong>Save and Next</strong> to save your response to MongoDB. Use <strong>Clear Response</strong> to empty your answer or <strong>Bookmark</strong> to flag for review.</li>
//             <li>Avoid reloading or closing the tab once the test starts; the browser will warn you.</li>
//           </ul>
//                 <button className="btn-submit" onClick={() => setModal(null)}>Close</button>
//               </>
//             )}

//             {modal === 'review' && (
//               <>
//                 <h2>Exam Summary</h2>
//                 <p>Answered: {stats.answered} / {stats.total}</p>
//                 <p>Marked for Review: {stats.marked}</p>
//                 <p>Unanswered: {stats.total - stats.answered}</p>
//                 <div className="modal-actions">
//                   <button className="btn-secondary" onClick={() => setModal(null)}>Back to Test</button>
//                   <button
//                     className="btn-save"
//                     onClick={() => {
//                       setModal(null);
//                       setSubmitted(true);
//                     }}
//                   >
//                     Confirm Submit
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }














































import { useEffect, useMemo, useState } from 'react';
import './App.css';
import MathText from './components/MathText.jsx';
const API_URL = import.meta.env.VITE_API_URL || '';

const INITIAL_SECONDS = 30 * 60;

function formatTime(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${hrs} : ${mins} : ${secs}`;
}

function formatDurationBadge(seconds = 0) {
  const totalMins = Math.round((seconds || 0) / 60);
  if (totalMins < 60) return `${totalMins} min`;
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

function formatSigned(num) {
  const n = Number(num) || 0;
  return n > 0 ? `+${n}` : `${n}`;
}

function describeMarking(marking) {
  if (!marking) return null;
  const full = formatSigned(marking.full);
  const wrong = formatSigned(marking.wrong);

  if (marking.mode === 'msq') {
    const partial =
      marking.partialPerOption && marking.partialPerOption > 0
        ? ` Partial: ${formatSigned(marking.partialPerOption)} per correct option (when no wrong option is selected).`
        : '';
    return `Full marks: ${full} | Wrong: ${wrong} | Zero: 0.${partial}`;
  }

  if (marking.mode === 'numerical') {
    return `Full marks: ${full} | Wrong: ${wrong} | Zero: 0 (Numerical value).`;
  }

  return `Full marks: ${full} | Wrong: ${wrong} | Zero: 0 (Single choice).`;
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
  const [selectedTestId, setSelectedTestId] = useState(getTestIdFromUrl);
  const [testsList, setTestsList] = useState([]);
  const [testsLoading, setTestsLoading] = useState(false);
  const [testsError, setTestsError] = useState('');
  const [testSearch, setTestSearch] = useState('');

  const [problems, setProblems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [numericDraft, setNumericDraft] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [loading, setLoading] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [modal, setModal] = useState(null);
  const [testConfig, setTestConfig] = useState({
    _id: '',
    title: 'Curious CBT System',
    durationSeconds: 30 * 60,
    totalMarks: null,
    submitted: false,
    instructions: [],
    parts: []
  });
const apiFetch = (endpoint, options = {}) => {
    return apiFetch(`${API_URL}${endpoint}`, options);
};
  const isExamActive =
    Boolean(selectedTestId) && testStarted && !submitted && !loading && problems.length > 0;

  async function fetchTestsList() {
    setTestsLoading(true);
    setTestsError('');
    try {
      const res = await apiFetch('/api/tests');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setTestsList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load available tests:', err);
      setTestsError('Could not fetch available tests.');
    } finally {
      setTestsLoading(false);
    }
  }

  useEffect(() => {
    if (!selectedTestId) {
      fetchTestsList();
    }
  }, [selectedTestId]);

  useEffect(() => {
    if (!selectedTestId) {
      setProblems([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchSelectedExam() {
      setLoading(true);
      setTestStarted(false);
      setSubmitted(false);
      setModal(null);
      setCurrentIndex(0);

      try {
        const res = await apiFetch(`/api/tests/${encodeURIComponent(selectedTestId)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();
        if (cancelled) return;

        const cfg = payload.testConfig || {
          _id: selectedTestId,
          title: 'Curious CBT System',
          durationSeconds: INITIAL_SECONDS,
          submitted: false,
          instructions: [],
          parts: []
        };
        const rawProbs = Array.isArray(payload.problems) ? payload.problems : [];
        const isAlreadySubmitted = Boolean(cfg.submitted);

        setTestConfig({ ...cfg, _id: cfg._id || selectedTestId, submitted: isAlreadySubmitted });
        setProblems(rawProbs);
        setCurrentIndex(0);
        setSecondsLeft(cfg.durationSeconds ?? INITIAL_SECONDS);
        setTestStarted(false);
        setSubmitted(isAlreadySubmitted);

        if (rawProbs[0]) {
          setNumericDraft(
            rawProbs[0].type === 'numerical' ? rawProbs[0].solution?.[0] ?? '' : ''
          );
        } else {
          setNumericDraft('');
        }
      } catch (err) {
        console.error('Failed to load selected exam:', err);
        if (!cancelled) {
          setProblems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchSelectedExam();
    return () => {
      cancelled = true;
    };
  }, [selectedTestId]);

  useEffect(() => {
    if (!isExamActive) return;

    function handleBeforeUnload(e) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }

    function handleKeyDown(e) {
      const isReloadKey =
        e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r');

      if (isReloadKey) {
        e.preventDefault();
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExamActive]);

  async function handleSubmitExam() {
    setModal(null);
    setSubmitted(true);
    setTestStarted(false);

    if (!selectedTestId) return;
    setTestConfig((prev) => ({ ...prev, submitted: true }));

    try {
      await apiFetch(`/api/tests/${encodeURIComponent(selectedTestId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submitted: true })
      });
    } catch (err) {
      console.error('Failed to mark test as submitted in MongoDB:', err);
    }
  }

  useEffect(() => {
    if (!isExamActive) return;

    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }

    const id = setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(id);
  }, [isExamActive, secondsLeft]);

  const currentProblem = problems[currentIndex];

  useEffect(() => {
    if (!currentProblem) return;
    setNumericDraft(
      currentProblem.type === 'numerical' ? currentProblem.solution?.[0] ?? '' : ''
    );
  }, [currentIndex, currentProblem?._id, currentProblem?.type]);

  const groupedParts = useMemo(() => {
    if (!testConfig.parts || testConfig.parts.length === 0) {
      return [
        {
          id: 'all',
          name: 'All Questions',
          items: problems.map((p, idx) => ({ p, idx }))
        }
      ];
    }

    let cursor = 0;
    return testConfig.parts.map((part) => {
      const slice = problems
        .slice(cursor, cursor + part.questionCount)
        .map((p, offset) => ({
          p,
          idx: cursor + offset
        }));
      cursor += part.questionCount;
      return { ...part, items: slice };
    });
  }, [problems, testConfig.parts]);

  const examInstructions = useMemo(() => {
    const parts = Array.isArray(testConfig?.parts) ? testConfig.parts : [];
    const customNotes = Array.isArray(testConfig?.instructions)
      ? testConfig.instructions.filter(Boolean)
      : [];

    const general = [
      `Total questions: ${problems.length}.`,
      `Duration: ${formatTime(testConfig?.durationSeconds ?? INITIAL_SECONDS)}. The test auto-submits when the timer reaches zero.`,
      'Click Save and Next to record your response. Use Clear Response to remove an answer or Bookmark to flag a question for review.',
      'Once started, you cannot return to the test list until you submit the exam.'
    ];

    let cursor = 1;
    const partRules = parts.map((part) => {
      const count = Number(part.questionCount) || 0;
      const startQ = cursor;
      const endQ = count > 0 ? cursor + count - 1 : cursor;
      cursor += count;

      const rangeLabel = count > 0 ? `   (${count}Q${count > 1 && 's'})` : '';
      return {
        id: part.id || part.name,
        heading: `${part.name}${rangeLabel}`,
        markingText: describeMarking(part.marking)
      };
    });

    return { general, partRules, customNotes };
  }, [testConfig, problems.length]);

  function renderInstructionsList() {
    return (
      <ul className="instructions-list">
        {examInstructions.general.map((line, i) => (
          <li key={`gen-${i}`}>
            <MathText text={line} />
          </li>
        ))}

        {examInstructions.partRules.map((rule) => (
          <li key={rule.id}>
            <strong>{rule.heading}:</strong>
            {rule.markingText && (
              <ul>
                <li>
                  <MathText text={rule.markingText} />
                </li>
              </ul>
            )}
          </li>
        ))}

        {examInstructions.customNotes.map((note, i) => (
          <li key={`note-${i}`}>
            <MathText text={note} />
          </li>
        ))}
      </ul>
    );
  }

  async function syncProblem(problemId, patch) {
    setProblems((prev) =>
      prev.map((p) => (p._id === problemId ? { ...p, ...patch } : p))
    );
    try {
      const res = await apiFetch(`/api/problems/${problemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...patch, testId: selectedTestId })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const updated = await res.json();
      setProblems((prev) =>
        prev.map((p) => {
          if (p._id !== problemId) return p;
          return {
            ...p,
            ...updated,
            solution: patch.solution !== undefined ? patch.solution : updated.solution,
            answered: patch.answered !== undefined ? patch.answered : updated.answered,
            marked: patch.marked !== undefined ? patch.marked : updated.marked
          };
        })
      );
      return updated;
    } catch (err) {
      console.error('Failed to update MongoDB:', err);
      return null;
    }
  }

  const stats = useMemo(() => {
    const total = problems.length;
    const visited = problems.filter((p) => p.visited).length;
    const answered = problems.filter((p) => p.answered).length;
    const marked = problems.filter((p) => (p.marked || []).length > 0).length;
    return { total, visited, answered, marked };
  }, [problems]);

  function handleChooseTest(testId) {
    setTestIdInUrl(testId);
    setSelectedTestId(testId);
  }

  function handleReturnToTestSelection() {
    if (isExamActive) return;
    setTestIdInUrl('');
    setSelectedTestId('');
    setTestStarted(false);
    setSubmitted(false);
    setModal(null);
  }

  function handleStartTest() {
    setSubmitted(false);
    setModal(null);
    setTestStarted(true);
    setCurrentIndex(0);
    setSecondsLeft(testConfig.durationSeconds ?? INITIAL_SECONDS);

    const first = problems[0];
    if (first && !first.visited) {
      syncProblem(first._id, { visited: true });
    }
  }

  function goToQuestion(index) {
    if (index < 0 || index >= problems.length) return;
    const target = problems[index];
    setCurrentIndex(index);
    if (target && !target.visited) {
      syncProblem(target._id, { visited: true });
    }
  }

  function handleSelectOption(optionKey) {
    if (!currentProblem) return;

    let nextSolution;
    if (currentProblem.allowMultiple) {
      const exists = currentProblem.solution.includes(optionKey);
      nextSolution = exists
        ? currentProblem.solution.filter((k) => k !== optionKey)
        : [...currentProblem.solution, optionKey];
    } else {
      nextSolution = [optionKey];
    }

    syncProblem(currentProblem._id, {
      solution: nextSolution,
      visited: true
    });
  }

  function handleNumericChange(e) {
    const raw = e.target.value;
    if (/^-?\d*\.?\d*$/.test(raw)) {
      setNumericDraft(raw);
    }
  }

  async function handleSaveAndNext() {
    if (!currentProblem) return;

    const patch =
      currentProblem.type === 'numerical'
        ? (() => {
            const trimmed = numericDraft.trim();
            const nextSolution = trimmed !== '' ? [trimmed] : [];
            return {
              solution: nextSolution,
              answered: nextSolution.length > 0,
              visited: true
            };
          })()
        : {
            answered: currentProblem.solution.length > 0,
            visited: true
          };

    await syncProblem(currentProblem._id, patch);

    if (currentIndex + 1 < problems.length) {
      goToQuestion(currentIndex + 1);
    }
  }

  function handleClearResponse() {
    if (!currentProblem) return;
    setNumericDraft('');
    syncProblem(currentProblem._id, {
      solution: [],
      answered: false
    });
  }

  function handleToggleBookmark() {
    if (!currentProblem) return;
    const isMarked = (currentProblem.marked || []).includes('review');
    syncProblem(currentProblem._id, {
      marked: isMarked ? [] : ['review'],
      visited: true
    });
  }

  function getPaletteClass(problem, idx) {
    const classes = ['q-tile'];
    if (idx === currentIndex) classes.push('active');
    if ((problem.marked || []).length > 0) classes.push('marked');
    else if (problem.answered) classes.push('answered');
    else if (problem.visited) classes.push('not-answered');
    return classes.join(' ');
  }

  // ==================== TEST SELECTION SCREEN ====================
  if (!selectedTestId) {
    const filteredTests = testsList.filter((t) => {
      const q = testSearch.trim().toLowerCase();
      if (!q) return true;
      return (
        String(t.title || '').toLowerCase().includes(q) ||
        String(t._id || '').toLowerCase().includes(q) ||
        (t.parts || []).some((p) => String(p.name || '').toLowerCase().includes(q))
      );
    });

    return (
      <div className="selector-shell">
        <div className="selector-container">
          <header className="selector-header">
            <div>
              <div className="brand-logo">
                <span className="logo-main">Curious</span>
                <span className="logo-sub">CBT ENGINE</span>
              </div>
              <h1 className="selector-title">Select a Test</h1>
              <p className="selector-subtitle">
                Choose an exam paper to open its instructions and question set.
              </p>
            </div>

            <div className="selector-toolbar">
              <input
                type="search"
                className="selector-search"
                placeholder="Search tests or sections..."
                value={testSearch}
                onChange={(e) => setTestSearch(e.target.value)}
              />
              <button
                type="button"
                className="btn-exit"
                onClick={fetchTestsList}
                disabled={testsLoading}
              >
                {testsLoading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </header>

          {testsLoading && (
            <div className="loading-box card">Loading stored tests...</div>
          )}

          {!testsLoading && testsError && (
            <div className="error-box card">
              <span>{testsError}</span>
              <button type="button" className="btn-submit" onClick={fetchTestsList}>
                Retry
              </button>
            </div>
          )}

          {!testsLoading && !testsError && filteredTests.length === 0 && (
            <div className="empty-box card">
              <p>
                {testSearch
                  ? `No tests match "${testSearch}".`
                  : 'No exams found in MongoDB yet. Seed a test to see it here.'}
              </p>
              {testSearch && (
                <button
                  type="button"
                  className="btn-exit"
                  onClick={() => setTestSearch('')}
                >
                  Clear Search
                </button>
              )}
            </div>
          )}

          {!testsLoading && !testsError && filteredTests.length > 0 && (
            <div className="test-grid">
              {filteredTests.map((test) => {
                const isSubmitted = Boolean(test.submitted);
                const qCount =
                  typeof test.questionCount === 'number'
                    ? test.questionCount
                    : (test.parts || []).reduce(
                        (acc, part) => acc + (Number(part.questionCount) || 0),
                        0
                      );

                return (
                  <article key={test._id} className="card test-card">
                    <div className="test-card-top">
                      <span className="test-id-pill">{test._id}</span>
                      {isSubmitted && (
                        <span className="attempt-badge badge-submitted">Submitted</span>
                      )}
                    </div>

                    <h2 className="test-card-title">{test.title}</h2>

                    <div className="test-card-metrics">
                      <div>
                        <span>Duration</span>
                        <strong>{formatDurationBadge(test.durationSeconds)}</strong>
                      </div>
                      <div>
                        <span>Questions</span>
                        <strong>{qCount}</strong>
                      </div>
                      {test.totalMarks != null && (
                        <div>
                          <span>Max Marks</span>
                          <strong>{test.totalMarks}</strong>
                        </div>
                      )}
                    </div>

                    {Array.isArray(test.parts) && test.parts.length > 0 && (
                      <div className="test-card-parts">
                        {test.parts.map((part, i) => (
                          <div key={part.id || i} className="test-part-row">
                            <span>{part.name}</span>
                            <strong>{part.questionCount}Q</strong>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="test-card-actions">
                      <button
                        type="button"
                        className="btn-save test-select-btn"
                        onClick={() => handleChooseTest(test._id)}
                      >
                        {isSubmitted ? 'View Status' : 'Select Test'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading-screen">Loading Curious CBT Interface...</div>;
  }

  if (!currentProblem) {
    return (
      <div className="loading-screen">
        <div className="empty-box card">
          <p>No problems found for test &ldquo;{selectedTestId}&rdquo;.</p>
          <button
            type="button"
            className="btn-submit"
            onClick={handleReturnToTestSelection}
          >
            Back to Test Selection
          </button>
        </div>
      </div>
    );
  }

  // ==================== INSTRUCTIONS SCREEN (BEFORE START) ====================
  if (!testStarted && !submitted) {
    return (
      <div className="start-shell">
        <div className="start-card">
          <div className="start-top-row">
            <div className="brand-logo">
              <span className="logo-main">Curious</span>
              <span className="logo-sub">CBT ENGINE</span>
            </div>
            <button
              type="button"
              className="btn-exit"
              onClick={handleReturnToTestSelection}
            >
              Back
            </button>
          </div>

          <h2>{testConfig.title} — Test Instructions</h2>
          <p className="start-subtitle">
            Read the instructions below carefully before starting your session. Once started,
            you cannot leave the exam until you submit.
          </p>

          {renderInstructionsList()}

          <div className="start-actions">
            <button
              type="button"
              className="btn-save start-btn"
              onClick={handleStartTest}
            >
              Start Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== SUBMITTED / THANK YOU SCREEN ====================
  if (submitted) {
    return (
      <div className="thankyou-shell">
        <div className="thankyou-card">
          <div className="brand-logo">
            <span className="logo-main">Curious</span>
            <span className="logo-sub">CBT ENGINE</span>
          </div>
          <h2>Thank you for completing {testConfig.title}!</h2>
          <p className="thankyou-sub">Your responses have been recorded in Curious.</p>

          <div className="thankyou-stats">
            <div className="stat-box">
              <strong>{stats.answered}</strong>
              <span>Answered</span>
            </div>
            <div className="stat-box">
              <strong>{stats.marked}</strong>
              <span>Marked</span>
            </div>
            <div className="stat-box">
              <strong>{stats.total - stats.answered}</strong>
              <span>Unanswered</span>
            </div>
          </div>

          <div className="thankyou-actions">
            <button
              type="button"
              className="btn-save"
              onClick={handleReturnToTestSelection}
            >
              Back to Tests
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE EXAM WORKSPACE (NO EXIT UNTIL SUBMIT) ====================
  const isBookmarked = (currentProblem.marked || []).includes('review');
  const badgeLabel =
    currentProblem.type === 'numerical'
      ? 'NUMERICAL'
      : currentProblem.allowMultiple
        ? 'MULTI-CORRECT (MSQ)'
        : 'SINGLE CHOICE (MCQ)';

  return (
    <div className="cbt-shell">
      <header className="topbar">
        <div className="brand-group">
          <div className="brand-logo">
            <span className="logo-main">Curious</span>
            <span className="logo-sub">CBT ENGINE</span>
          </div>
          <div className="test-meta">
            <h1>{testConfig.title}</h1>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn-submit" onClick={() => setModal('review')}>
            Review and Submit <span>&rarr;</span>
          </button>
        </div>
      </header>

      <main className="workspace">
        <aside className="card sidebar-left">
          <div className="parts-list">
            {groupedParts.map((part) => (
              <div key={part.id} className="part-section">
                <div className="part-title">
                  <span>{part.name}</span>
                </div>
                <div className="question-grid">
                  {part.items.map(({ p, idx }) => (
                    <button
                      key={p._id}
                      className={getPaletteClass(p, idx)}
                      onClick={() => goToQuestion(idx)}
                    >
                      {p.number}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="legend">
            <div className="legend-title">LEGEND</div>
            <div className="legend-item">
              <span className="dot answered"></span> Answered
            </div>
            <div className="legend-item">
              <span className="dot marked"></span> Marked for Review
            </div>
            <div className="legend-item">
              <span className="dot not-answered"></span> Not Answered
            </div>
            <div className="legend-item">
              <span className="dot not-visited"></span> Not Visited
            </div>
          </div>
        </aside>

        <section className="center-column">
          <div className="card question-card">
            <div className="question-meta-row">
              <div className="question-label">QUESTION {currentProblem.number}</div>
              <span className="type-badge">{badgeLabel}</span>
            </div>

            <div className="question-prompt">
              <MathText text={currentProblem.prompt} />
            </div>

            {currentProblem.imageUrl && (
              <div className="problem-image-wrap">
                <img
                  src={currentProblem.imageUrl}
                  alt={currentProblem.imageAlt || `Question ${currentProblem.number}`}
                  className="problem-image"
                />
              </div>
            )}

            {currentProblem.type === 'numerical' ? (
              <div className="numerical-box">
                <label htmlFor="num-answer" className="numerical-label">
                  Enter Numerical Answer
                </label>
                <input
                  id="num-answer"
                  type="text"
                  inputMode="decimal"
                  className="numerical-input"
                  placeholder="Type value (e.g., 72 or -3.5)"
                  value={numericDraft}
                  onChange={handleNumericChange}
                />
              </div>
            ) : (
              <div className="options-list">
                {currentProblem.options.map((opt) => {
                  const selected = currentProblem.solution.includes(opt.key);
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      className={`option-row ${selected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(opt.key)}
                    >
                      <span className="option-badge">{opt.key}</span>
                      <span className="option-text">
                        <MathText text={opt.text} />
                      </span>
                      {currentProblem.allowMultiple && (
                        <span className="multi-check">{selected ? '✓' : ''}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="card action-bar">
            <button
              type="button"
              className={`btn-secondary ${isBookmarked ? 'bookmarked' : ''}`}
              onClick={handleToggleBookmark}
            >
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <div className="action-right">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleClearResponse}
              >
                Clear Response
              </button>
              <button
                type="button"
                className="btn-save"
                onClick={handleSaveAndNext}
              >
                Save and Next
              </button>
            </div>
          </div>
        </section>

        <aside className="sidebar-right">
          <div className="timer-card">
            <div className="timer-digits">{formatTime(secondsLeft)}</div>
            <div className="timer-caption">TIME REMAINING</div>
          </div>

          <div className="card overview-card">
            <div className="overview-title">OVERVIEW</div>
            <div className="overview-row">
              <span>Total Questions</span>
              <strong>{stats.total}</strong>
            </div>
            <div className="overview-row">
              <span>Visited</span>
              <strong>{stats.visited}</strong>
            </div>
            <div className="overview-row">
              <span>Answered</span>
              <strong>{stats.answered}</strong>
            </div>
            <div className="overview-row">
              <span>Marked for Review</span>
              <strong>{stats.marked}</strong>
            </div>
          </div>

          <button
            type="button"
            className="card instructions-btn"
            onClick={() => setModal('instructions')}
          >
            Read Instructions
          </button>
        </aside>
      </main>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {modal === 'instructions' && (
              <>
                <h2>Curious CBT Instructions</h2>
                {renderInstructionsList()}
                <button className="btn-submit" onClick={() => setModal(null)}>
                  Close
                </button>
              </>
            )}

            {modal === 'review' && (
              <>
                <h2>Exam Summary</h2>
                <p>
                  Answered: {stats.answered} / {stats.total}
                </p>
                <p>Marked for Review: {stats.marked}</p>
                <p>Unanswered: {stats.total - stats.answered}</p>
                <div className="modal-actions">
                  <button className="btn-secondary" onClick={() => setModal(null)}>
                    Back to Test
                  </button>
                  <button className="btn-save" onClick={handleSubmitExam}>
                    Confirm Submit
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}