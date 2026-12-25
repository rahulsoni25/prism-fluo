import Link from 'next/link';
import { SHARE_IMAGE } from '@/lib/landing';

const TITLE = 'Privacy and data handling';
const DESCRIPTION = 'What PRISM stores, where it goes and which services process it.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/privacy' },
  openGraph: { type: 'website', locale: 'en_IN', title: TITLE, description: DESCRIPTION, siteName: 'PRISM', url: '/privacy', images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

// Every statement here must match the code. Update this page when a data flow changes.
const SECTIONS = [
  ['What you give us', [
    'Account details: your name, company and work email, and a password (stored hashed) or your Google sign-in.',
    'Your work: briefs, the files you upload, and the insights and decks made from them.',
    'Pilot requests: the details you type into the pilot form, which are emailed to our team.',
  ]],
  ['What happens to uploaded files', [
    'The data read from your files is saved in our database so that insights and decks can be built.',
    'Large files pass through temporary file storage. The stored copy is deleted after the file is processed; if processing fails, a copy can remain.',
    'Some large files are converted by a file-conversion service before they are read.',
  ]],
  ['Services that process your data', [
    'Vercel: hosting and temporary file storage.',
    'Supabase: database.',
    'Google (Gemini) and OpenRouter: AI models that receive content from your data to draft insights.',
    'CloudConvert: conversion of some large files.',
    'Resend or Gmail: sending email.',
    'Each of these services handles data under its own terms.',
  ]],
  ['Who can see your work', [
    'Your analyses are tied to your account. Anyone you give a share link to can view what it shares.',
    'PRISM strategists and administrators can access data in order to run the service.',
  ]],
  ['Keeping and deleting', [
    'Briefs and analyses are kept until they are deleted. There is no automatic expiry.',
    'To ask what we hold about you, or to have it deleted, send a request through the form on our home page.',
    'We use a cookie to keep you signed in.',
  ]],
];

export default function Privacy() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px 80px', lineHeight: 1.65 }}>
      <p><Link href="/" style={{ color: '#0369A1', fontWeight: 600 }}>&larr; PRISM</Link></p>
      <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 400, fontSize: 36, lineHeight: 1.15, margin: '16px 0 8px' }}>
        Privacy and data handling
      </h1>
      <p style={{ color: '#475569' }}>Last updated 14 December 2026. PRISM is run by Fluo Digital.</p>
      {SECTIONS.map(([title, items]) => (
        <section key={title} style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 19, marginBottom: 10 }}>{title}</h2>
          <ul style={{ paddingLeft: 20, color: '#334155' }}>
            {items.map((t) => <li key={t} style={{ marginBottom: 8 }}>{t}</li>)}
          </ul>
        </section>
      ))}
    </main>
  );
}
