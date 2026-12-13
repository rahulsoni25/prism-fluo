'use client';
/**
 * "Book a pilot" form on the public landing page. Posts to /api/pilot,
 * which emails the team. Visible labels, inline errors next to each field,
 * a real loading state, and an honest error if delivery fails.
 */

import { useState } from 'react';
import styles from '@/app/home.module.css';

const TEAM_SIZES = ['1–10 strategists', '11–50 strategists', '51–200 strategists', '200+ (multi-agency group)'];

export default function PilotForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const local = {};
    if (!String(data.name).trim()) local.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.email).trim())) local.email = 'Please enter a valid work email.';
    if (!String(data.company).trim()) local.company = 'Please enter your agency or company.';
    setErrors(local);
    if (Object.keys(local).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(local)[0]}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/pilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setStatus('sent'); return; }
      if (json.errors) setErrors(json.errors);
      setMessage(json.error ?? 'Please check the highlighted fields.');
      setStatus('error');
    } catch {
      setMessage('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className={styles.formDone} role="status">
        <h3>Request received.</h3>
        <p>We&apos;ll reply to your work email to set up the pilot.</p>
      </div>
    );
  }

  const fieldProps = (name) => ({
    id: `pilot-${name}`,
    name,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `pilot-${name}-err` : undefined,
  });
  const err = (name) => errors[name] && <p id={`pilot-${name}-err`} className={styles.fieldErr}>{errors[name]}</p>;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="pilot-name">Full name</label>
          <input {...fieldProps('name')} autoComplete="name" required />
          {err('name')}
        </div>
        <div className={styles.formField}>
          <label htmlFor="pilot-email">Work email</label>
          <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" required />
          {err('email')}
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="pilot-company">Agency or company</label>
          <input {...fieldProps('company')} autoComplete="organization" required />
          {err('company')}
        </div>
        <div className={styles.formField}>
          <label htmlFor="pilot-role">Your role <span>(optional)</span></label>
          <input {...fieldProps('role')} autoComplete="organization-title" placeholder="e.g. Head of Strategy" />
        </div>
      </div>
      <div className={styles.formField}>
        <label htmlFor="pilot-teamSize">Strategy team size</label>
        <select {...fieldProps('teamSize')} defaultValue={TEAM_SIZES[1]}>
          {TEAM_SIZES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className={styles.formField}>
        <label htmlFor="pilot-message">What should the pilot prove? <span>(optional)</span></label>
        <textarea {...fieldProps('message')} rows={3} placeholder="e.g. Make sense of our survey, search and social data for a pitch next month, with numbers we can defend." />
      </div>
      {/* Honeypot: hidden from people and screen readers, bots fill it. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="pilot-website">Website</label>
        <input id="pilot-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {message && <p className={styles.formMsg} role="alert">{message}</p>}
      <button type="submit" className={styles.btnPrimary} disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a pilot'}
      </button>
      <p className={styles.formNote}>A person reads every request. No sales sequence, no spam.</p>
    </form>
  );
}
