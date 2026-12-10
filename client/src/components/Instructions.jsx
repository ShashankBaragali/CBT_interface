import { useMemo } from 'react';
import MathText from './MathText.jsx';
import './Instructions.css';

function defaultFormatTime(totalSeconds = 0) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${hrs} : ${mins} : ${secs}`;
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

export default function Instructions({
  testConfig,
  totalQuestions = 0,
  formatTime = defaultFormatTime
}) {
  const { general, partRules, customNotes } = useMemo(() => {
    const parts = Array.isArray(testConfig?.parts) ? testConfig.parts : [];
    const extra = Array.isArray(testConfig?.instructions)
      ? testConfig.instructions.filter(Boolean)
      : [];

    const generalLines = [
      `Total questions: ${totalQuestions}.`,
      `Duration: ${formatTime(testConfig?.durationSeconds ?? 0)}. The test auto-submits when the timer reaches zero.`,
      'Click Save and Next to record your response. Use Clear Response to remove an answer or Bookmark to flag a question for review.',
      'Once started, you cannot return to the test list until you submit the exam.'
    ];

    let cursor = 1;
    const generatedParts = parts.map((part) => {
      const count = Number(part.questionCount) || 0;
      const startQ = cursor;
      const endQ = count > 0 ? cursor + count - 1 : cursor;
      cursor += count;

      const rangeLabel = count > 0 ? ` (Q${startQ}–Q${endQ}, ${count}Q)` : '';
      return {
        id: part.id || part.name,
        heading: `${part.name}${rangeLabel}`,
        markingText: describeMarking(part.marking)
      };
    });

    return {
      general: generalLines,
      partRules: generatedParts,
      customNotes: extra
    };
  }, [testConfig, totalQuestions, formatTime]);

  return (
    <div>
      {general.map((line, i) => (
        <li key={`gen-${i}`}>
          <MathText text={line} />
        </li>
      ))}

      {partRules.map((rule) => (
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

      {customNotes.map((note, i) => (
        <li key={`note-${i}`}>
          <MathText text={note} />
        </li>
      ))}</div>
  );
}