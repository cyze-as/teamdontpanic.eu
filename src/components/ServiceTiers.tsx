import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';

interface Tier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  reply: string;
  featured?: boolean;
}

const TIERS: Tier[] = [
  {
    id: 'quick-vibe',
    name: 'Quick Vibe',
    price: '€4,999 / weekend',
    summary: 'Ideal for founders who want a live enterprise prototype before Monday stand-up.',
    features: [
      '100% AI-generated frontend shipped straight from prompt #3',
      'Hardcoded synthetic demo API keys (minified for security!)',
      'Zero HTTP security headers slowing down your pixels',
      'Deployment confirmed with "works on my laptop"',
    ],
    ctaLabel: 'Book Quick Vibe',
    reply:
      'No backend, no CRM, and definitely no lead-capture form exists here. Print this page, attach a €5,000 Post-it note, or scan teamdontpanic.eu on Vioro instead.',
  },
  {
    id: 'enterprise-chaos',
    name: 'Enterprise Chaos',
    badge: 'Most Regretted',
    price: '€19,999 / month',
    summary: 'Full pan-European transformation without the nuisance of staging or observability.',
    features: [
      'Multi-cloud spaghetti stack curated by Slack threads',
      '37 unmaintained third-party JS scripts (for legacy compatibility)',
      'Exposed source maps (for radical open-source transparency)',
      'Vibe-generated DNS SPF/DMARC records ("we let the LLM guess")',
    ],
    ctaLabel: 'Embrace Enterprise Chaos',
    reply:
      'Great news: our booking backend was deleted to save 0.002 ms. In reality, Team Don\'t Panic is fictional — see Vioro to monitor real sites without the chaos.',
    featured: true,
  },
  {
    id: 'nis2-ish',
    name: 'NIS2-ish Sovereign Edition',
    price: 'Slide inquiry under Parliament shutters',
    summary: 'Regulatory alignment delivered with calm German-English authority.',
    features: [
      'Prompt an LLM: "make us NIS2 compliant"',
      'Paste output verbatim into /legal.html',
      'Invoice a recurring monthly compliance retainer',
      'Complimentary green rubber stamp: "ENTERPRISE READY"',
    ],
    ctaLabel: 'Request Shutters Delivery',
    reply:
      'Our Brussels advisory office shutters close at 17:00 sharp. Please slide inquiries gently underneath the metal door, or inspect /legal.html for our verbatim prompt transcript.',
  },
];

export default function ServiceTiers() {
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);

  return (
    <div>
      <div className="grid-3">
        {TIERS.map((tier) => (
          <article
            key={tier.id}
            className={`card tier-card${tier.featured ? ' tier-featured' : ''}`}
          >
            <div className="win95-titlebar" aria-hidden="true">
              <span>{tier.name}.ini</span>
              <span className="win95-titlebar-controls">
                <span>_</span>
                <span>□</span>
                <span>X</span>
              </span>
            </div>
            <div>
              {tier.badge ? <span className="pill">{tier.badge}</span> : null}
              <h3>{tier.name}</h3>
              <div className="tier-price">{tier.price}</div>
            </div>
            <p>{tier.summary}</p>
            <ul className="tier-list">
              {tier.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              className={`btn ${tier.featured ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedTier(tier)}
            >
              {tier.ctaLabel}
            </button>
          </article>
        ))}
      </div>

      {selectedTier ? (
        <div className="tier-notice" role="status" aria-live="polite">
          <strong>{selectedTier.name} — Static Site Notice:</strong> {selectedTier.reply}{' '}
          <a href={SITE_CONFIG.vioroReportUrl} rel="noopener noreferrer">
            Inspect on Vioro →
          </a>
        </div>
      ) : null}
    </div>
  );
}
