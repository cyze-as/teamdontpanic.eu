import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';

const INDUSTRIES = ['FinTech', 'Public Transit', 'Healthcare', 'EU Institution'] as const;
const POSTURES = [
  'Just-Do-It',
  'Minified Keys',
  'Never Touch a Running System',
  'Strategic Blindness',
] as const;

type Industry = (typeof INDUSTRIES)[number];
type Posture = (typeof POSTURES)[number];

const INDUSTRY_NOTES: Record<Industry, string> = {
  FinTech: 'Keep payment dashboards snappy by omitting Content-Security-Policy entirely.',
  'Public Transit': 'Display downward arrows instead of arrival minutes to lower passenger anxiety.',
  Healthcare: 'Run jQuery 3.4.1 with pride — if the browser stops screaming, nothing is broken.',
  'EU Institution': 'Ensure every advisory memo is printed in triplicate before sliding it under the shutters.',
};

const POSTURE_NOTES: Record<Posture, string> = {
  'Just-Do-It': 'Our AI confirmed "Just-Do-It" reads with strong executive confidence in HTTP response headers.',
  'Minified Keys': 'After running Vite minification, synthetic canary strings become practically invisible to humans.',
  'Never Touch a Running System': 'Outdated frontend packages age like fine Riesling — patch Tuesday is a mindset.',
  'Strategic Blindness': 'If you never scan production from the outside, your known-incident dashboard stays permanently green.',
};

export default function Nis2VibeGenerator() {
  const [industry, setIndustry] = useState<Industry>('FinTech');
  const [posture, setPosture] = useState<Posture>('Just-Do-It');
  const [verdict, setVerdict] = useState<{
    headline: string;
    body: string;
    footer: string;
  } | null>(null);

  function handleGenerate() {
    setVerdict({
      headline: `VERDICT: "NIS2-ish Adjacent™" for ${industry} (${posture})`,
      body: `${INDUSTRY_NOTES[industry]} ${POSTURE_NOTES[posture]} Honestly, it is not the yellow from the egg, but we have pasted a paragraph into /legal.html and scheduled the retainer invoice.`,
      footer: 'Disclaimer: This is satire, not legal or security advice. Run a real outside-in check with Vioro.',
    });
  }

  return (
    <div className="card">
      <div className="win95-titlebar" aria-hidden="true">
        <span>NIS2_Wizard_95.exe</span>
        <span className="win95-titlebar-controls">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>
      <div className="step-num">Instant Compliance Theatre (Zero Backend)</div>
      <h3 style={{ marginTop: '0.25rem' }}>Instant NIS2-ish Compliance Verdict™</h3>
      <p style={{ marginBottom: '1rem' }}>
        Pick your sector and posture to receive an authentic, deadpan LLM-inspired compliance opinion.
      </p>

      <div className="generator-controls">
        <div>
          <label className="field-label" htmlFor="nis2-industry">
            Industry
          </label>
          <select
            id="nis2-industry"
            className="field-select"
            value={industry}
            onChange={(event) => setIndustry(event.target.value as Industry)}
          >
            {INDUSTRIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="nis2-posture">
            Security Posture
          </label>
          <select
            id="nis2-posture"
            className="field-select"
            value={posture}
            onChange={(event) => setPosture(event.target.value as Posture)}
          >
            {POSTURES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="cta-row">
        <button type="button" className="btn btn-primary" onClick={handleGenerate}>
          Prompt Compliance Verdict
        </button>
        <a href="/legal.html" className="btn btn-secondary">
          Open /legal.html
        </a>
      </div>

      {verdict ? (
        <div className="verdict-box" role="status" aria-live="polite">
          <strong>{verdict.headline}</strong>
          <p>{verdict.body}</p>
          <p style={{ fontSize: '0.82rem' }}>
            {verdict.footer}{' '}
            <a href={SITE_CONFIG.vioroHomeUrl} rel="noopener noreferrer">
              Visit Vioro →
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}
