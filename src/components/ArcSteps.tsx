import React from 'react';

interface Step { title: string; text: string; number?: string }

/** Três etapas apoiadas sobre a linha do domo. No celular, a linha desce ao lado do texto. */
export default function ArcSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="arc-steps">
      <svg viewBox="0 0 1200 250" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
        <path d="M0 250C150 85 360 1 600 1s450 84 600 249" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="n">{step.number || String(index + 1).padStart(2, '0')}</span>
            <h3 className="t-md">{step.title}</h3>
            <p className="t-small">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
