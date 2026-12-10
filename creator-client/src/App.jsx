import { useEffect, useState } from 'react';
import './App.css';

const DEFAULT_OPTIONS = [
  { key: 'A', text: '' },
  { key: 'B', text: '' },
  { key: 'C', text: '' },
  { key: 'D', text: '' }
];

function makeNewPart(index) {
  return {
    id: `part-${Date.now()}-${index}`,
    name: `Part ${index + 1}`,
    questionCount: 3,
    marking: { mode: 'single', full: 3, wrong: -1, partialPerOption: 0 }
  };
}

export default function App() {
  const [title, setTitle] = useState('Curious CBT Exam');
  const [durationMinutes, setDurationMinutes] = useState(180);
  const [totalMarks, setTotalMarks] = useState(120);
  const [parts, setParts] = useState([]);
  const [problemsCount, setProblemsCount] = useState(0);
  const [savingConfig, setSavingConfig] = useState(false);

  const [partId, setPartId] = useState('');
  const [appendToPart, setAppendToPart] = useState(true);
  const [insertAtNumber, setInsertAtNumber] = useState('');
  const [questionKind, setQuestionKind] = useState('single');
  const [prompt, setPrompt] = useState('');

  const [markingMode, setMarkingMode] = useState('single');
  const [fullMarks, setFullMarks] = useState(3);
  const [wrongMarks, setWrongMarks] = useState(-1);
  const [partialPerOption, setPartialPerOption] = useState(0);

  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [correctKeys, setCorrectKeys] = useState([]);
  const [numericalAns, setNumericalAns] = useState('');
  const [tolerance, setTolerance] = useState(0);

  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [uploadingImg, setUploadingImg] = useState(false);

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  async function loadMeta() {
    try {
      const res = await fetch('/api/meta');
      const data = await res.json();
      const cfg = data.config || {};
      const loadedParts = cfg.parts || [];

      setTitle(cfg.title || 'Curious CBT Exam');
      setDurationMinutes(Math.round((cfg.durationSeconds ?? 10800) / 60));
      setTotalMarks(cfg.totalMarks ?? 120);
      setParts(loadedParts);
      setProblemsCount((data.problems || []).length);

      if (loadedParts.length > 0) {
        const current = loadedParts.find((p) => p.id === partId) || loadedParts[0];
        applyPart(current);
      }
    } catch (err) {
      setStatusMsg(`Failed to load config: ${err.message}`);
    }
  }

  useEffect(() => {
    loadMeta();
  }, []);

  function applyPart(part) {
    if (!part) return;
    setPartId(part.id);
    const m = part.marking || {};
    setMarkingMode(m.mode || 'single');
    setFullMarks(m.full ?? 3);
    setWrongMarks(m.wrong ?? -1);
    setPartialPerOption(m.partialPerOption ?? 0);

    if (m.mode === 'msq') setQuestionKind('msq');
    else if (m.mode === 'numerical') setQuestionKind('numerical');
    else setQuestionKind('single');
  }

  function handlePartChange(e) {
    const selected = parts.find((p) => p.id === e.target.value);
    applyPart(selected);
  }

  function handlePartFieldChange(id, field, value) {
    setParts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        if (field === 'questionCount') {
          return { ...p, questionCount: Math.max(0, Number(value) || 0) };
        }
        return { ...p, [field]: value };
      })
    );
  }

  function handleAddPart() {
    const next = [...parts, makeNewPart(parts.length)];
    setParts(next);
    if (!partId && next.length > 0) {
      applyPart(next[0]);
    }
  }

  function handleRemovePart(id) {
    const filtered = parts.filter((p) => p.id !== id);
    setParts(filtered);
    if (partId === id) {
      if (filtered.length > 0) applyPart(filtered[0]);
      else setPartId('');
    }
  }

  async function handleSaveConfig() {
    setSavingConfig(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          durationSeconds: Math.max(1, Number(durationMinutes) || 180) * 60,
          totalMarks: Number(totalMarks) || 0,
          parts
        })
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || 'Failed to save config');
      setParts(updated.parts || []);
      setStatusMsg('Saved custom parts, question counts, and timer to MongoDB!');
    } catch (err) {
      setStatusMsg(`Config error: ${err.message}`);
    } finally {
      setSavingConfig(false);
    }
  }

  function handleKindChange(kind) {
    setQuestionKind(kind);
    setCorrectKeys([]);
    if (kind === 'single') {
      setMarkingMode('single');
      setFullMarks(3);
      setWrongMarks(-1);
      setPartialPerOption(0);
    } else if (kind === 'msq') {
      setMarkingMode('msq');
      setFullMarks(4);
      setWrongMarks(-2);
      setPartialPerOption(1);
    } else {
      setMarkingMode('numerical');
      setFullMarks(4);
      setWrongMarks(0);
      setPartialPerOption(0);
    }
  }

  function handleOptionTextChange(key, value) {
    setOptions((prev) => prev.map((o) => (o.key === key ? { ...o, text: value } : o)));
  }

  function toggleCorrectOption(key) {
    if (questionKind === 'single') {
      setCorrectKeys([key]);
    } else {
      setCorrectKeys((prev) =>
        prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
      );
    }
  }

  async function handleImageFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImg(true);
    setStatusMsg('');
    try {
      const reader = new FileReader();
      const dataUrl = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/upload-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, dataUrl })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Upload failed');

      setImageUrl(out.imageUrl);
      if (!imageAlt) setImageAlt(file.name);
      setStatusMsg(`Uploaded image to ${out.imageUrl}`);
    } catch (err) {
      setStatusMsg(`Image upload error: ${err.message}`);
    } finally {
      setUploadingImg(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!prompt.trim()) {
      setStatusMsg('Please enter a question prompt.');
      return;
    }

    setSaving(true);
    setStatusMsg('');

    const isNumerical = questionKind === 'numerical';
    const payload = {
      partId,
      appendToPart,
      insertAtNumber: insertAtNumber ? Number(insertAtNumber) : undefined,
      type: isNumerical ? 'numerical' : 'mcq',
      allowMultiple: questionKind === 'msq',
      prompt,
      imageUrl,
      imageAlt,
      options: isNumerical
        ? []
        : options.filter((o) => o.text.trim() !== '' || correctKeys.includes(o.key)),
      correctAnswer: isNumerical
        ? numericalAns.trim() !== ''
          ? [numericalAns.trim()]
          : []
        : correctKeys,
      tolerance: isNumerical ? Number(tolerance) || 0 : 0,
      marking: {
        mode: markingMode,
        full: Number(fullMarks),
        wrong: Number(wrongMarks),
        partialPerOption: Number(partialPerOption)
      }
    };

    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const created = await res.json();
      if (!res.ok) throw new Error(created.error || 'Failed to save question');

      setStatusMsg(`Saved Question #${created.number} to MongoDB!`);
      setPrompt('');
      setOptions(DEFAULT_OPTIONS);
      setCorrectKeys([]);
      setNumericalAns('');
      setImageUrl('');
      setImageAlt('');
      setInsertAtNumber('');
      await loadMeta();
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  const configuredTotalQs = parts.reduce((sum, p) => sum + (Number(p.questionCount) || 0), 0);

  return (
    <div className="creator-shell">
      <header className="creator-header">
        <div>
          <span className="tag">CURIOUS • QUESTION &amp; PART BUILDER</span>
          <h1>Create Questions &amp; Configure Parts</h1>
        </div>
        <div className="count-pill">
          Questions in DB: {problemsCount} • Part Sum: {configuredTotalQs}
        </div>
      </header>

      <section className="builder-card">
        <div className="builder-top">
          <h2>Parts &amp; Test Settings</h2>
          <button type="button" className="mini-btn" onClick={handleAddPart}>
            + Add Part
          </button>
        </div>

        <div className="row-3">
          <div className="field">
            <label>Exam Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label>Duration (minutes)</label>
            <input
              type="number"
              min="1"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Total Marks</label>
            <input
              type="number"
              min="0"
              value={totalMarks}
              onChange={(e) => setTotalMarks(e.target.value)}
            />
          </div>
        </div>

        <div className="parts-editor-list">
          {parts.map((part, index) => (
            <div key={part.id} className="part-editor-row">
              <span className="part-idx">#{index + 1}</span>
              <input
                type="text"
                className="part-name-input"
                placeholder="Part name (e.g., Mechanics, Organic, Section 1)"
                value={part.name}
                onChange={(e) => handlePartFieldChange(part.id, 'name', e.target.value)}
              />
              <label className="inline-num">
                Qs:
                <input
                  type="number"
                  min="0"
                  value={part.questionCount}
                  onChange={(e) => handlePartFieldChange(part.id, 'questionCount', e.target.value)}
                />
              </label>
              <button
                type="button"
                className="remove-btn"
                onClick={() => handleRemovePart(part.id)}
                title="Remove part"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="secondary-save-btn"
          onClick={handleSaveConfig}
          disabled={savingConfig}
        >
          {savingConfig ? 'Saving Parts & Settings...' : 'Save Parts & Test Settings'}
        </button>
      </section>

      <form className="creator-form" onSubmit={handleSubmit}>
        <h2>New Question</h2>

        <div className="row-2">
          <div className="field">
            <label>Assign to Part</label>
            <select value={partId} onChange={handlePartChange}>
              {parts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.questionCount} Qs)
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Exact Question # (optional override)</label>
            <input
              type="number"
              min="1"
              placeholder="Auto-places in selected part"
              value={insertAtNumber}
              onChange={(e) => setInsertAtNumber(e.target.value)}
            />
          </div>
        </div>

        <label className="checkbox-inline">
          <input
            type="checkbox"
            checked={appendToPart}
            onChange={(e) => setAppendToPart(e.target.checked)}
          />
          Place at end of selected part &amp; increment that part&apos;s question count by 1
        </label>

        <div className="field">
          <label>Question Type</label>
          <div className="kind-tabs">
            {[
              ['single', 'Single Correct (MCQ)'],
              ['msq', 'Multi-Correct (MSQ)'],
              ['numerical', 'Numerical Value']
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`kind-btn ${questionKind === val ? 'active' : ''}`}
                onClick={() => handleKindChange(val)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="marking-box">
          <div className="marking-title">Marking Scheme (Saved to Selected Part)</div>
          <div className="row-4">
            <div className="field">
              <label>Mode</label>
              <select value={markingMode} onChange={(e) => setMarkingMode(e.target.value)}>
                <option value="single">single</option>
                <option value="msq">msq</option>
                <option value="numerical">numerical</option>
                <option value="paragraph_12">paragraph_12</option>
              </select>
            </div>
            <div className="field">
              <label>Full Marks (+)</label>
              <input
                type="number"
                step="0.5"
                value={fullMarks}
                onChange={(e) => setFullMarks(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Wrong Marks</label>
              <input
                type="number"
                step="0.5"
                value={wrongMarks}
                onChange={(e) => setWrongMarks(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Partial / Option</label>
              <input
                type="number"
                step="0.5"
                value={partialPerOption}
                onChange={(e) => setPartialPerOption(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="field">
          <label>Question Prompt (supports $LaTeX$)</label>
          <textarea
            rows="4"
            placeholder="Enter question text, e.g., Find $\\frac{dy}{dx}$ when $y = x^3$..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            required
          />
        </div>

        <div className="image-box">
          <div className="row-2">
            <div className="field">
              <label>Attach Image (Optional)</label>
              <input type="file" accept="image/*" onChange={handleImageFile} />
              {uploadingImg && <small className="hint">Uploading...</small>}
            </div>
            <div className="field">
              <label>Image Path / URL</label>
              <input
                type="text"
                placeholder="/uploads/diagram.png"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label>Image Alt Text (Optional)</label>
            <input
              type="text"
              placeholder="Short description of the diagram"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
            />
          </div>
        </div>

        {questionKind === 'numerical' ? (
          <div className="row-2">
            <div className="field">
              <label>Correct Numerical Answer</label>
              <input
                type="text"
                placeholder="e.g., 12 or 0.54"
                value={numericalAns}
                onChange={(e) => setNumericalAns(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Tolerance (±)</label>
              <input
                type="number"
                step="0.01"
                value={tolerance}
                onChange={(e) => setTolerance(e.target.value)}
              />
            </div>
          </div>
        ) : (
          <div className="field">
            <label>
              Options (click badge to mark {questionKind === 'single' ? 'correct answer' : 'correct option(s)'})
            </label>
            <div className="options-grid">
              {options.map((opt) => {
                const isCorrect = correctKeys.includes(opt.key);
                return (
                  <div key={opt.key} className={`opt-row ${isCorrect ? 'correct' : ''}`}>
                    <button
                      type="button"
                      className="opt-toggle"
                      onClick={() => toggleCorrectOption(opt.key)}
                    >
                      {opt.key} {isCorrect ? '✓' : ''}
                    </button>
                    <input
                      type="text"
                      placeholder={`Option ${opt.key} text (supports $LaTeX$)`}
                      value={opt.text}
                      onChange={(e) => handleOptionTextChange(opt.key, e.target.value)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {statusMsg && <div className="status-banner">{statusMsg}</div>}

        <button type="submit" className="submit-btn" disabled={saving || uploadingImg}>
          {saving ? 'Saving Question...' : 'Save Question to MongoDB'}
        </button>
      </form>
    </div>
  );
}