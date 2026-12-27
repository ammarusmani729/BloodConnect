import { useEffect, useState } from 'react';
import './launch.css';

function DropMark({ crest = false }) {
  return crest ? <svg viewBox="0 0 40 40" aria-hidden="true" className="bc-crest"><path d="M20 4C20 4 9 16.5 9 24.5C9 30.575 13.925 35.5 20 35.5C26.075 35.5 31 30.575 31 24.5C31 16.5 20 4 20 4Z" fill="currentColor"/><path d="M20 28.5C20 28.5 14.5 24.8 14.5 21.1C14.5 19.3 15.9 18 17.5 18C18.6 18 19.5 18.6 20 19.5C20.5 18.6 21.4 18 22.5 18C24.1 18 25.5 19.3 25.5 21.1C25.5 24.8 20 28.5 20 28.5Z" fill="#B91C1C"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C12 2.5 5.5 9.8 5.5 14.5C5.5 18.09 8.41 21 12 21C15.59 21 18.5 18.09 18.5 14.5C18.5 9.8 12 2.5 12 2.5Z" fill="#B91C1C"/><path d="M12 11.2V16.8M9.2 14H14.8" stroke="#F7F3F0" strokeWidth="2" strokeLinecap="round"/></svg>;
}

export default function LaunchScreen({ mode, onFinish, onAuth }) {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('bloodconnectLanguage') || 'en'; } catch { return 'en'; }
  });
  const returning = mode === 'splash';
  const ur = language === 'ur';
  useEffect(() => {
    if (!returning) return undefined;
    const timer = window.setTimeout(onFinish, 3500);
    return () => window.clearTimeout(timer);
  }, [returning, onFinish]);
  function changeLanguage(value) {
    setLanguage(value);
    try { localStorage.setItem('bloodconnectLanguage', value); } catch { /* Storage may be disabled. */ }
  }
  return <section className="bc-launch" aria-label={returning ? 'BloodConnect splash' : 'BloodConnect welcome'}>
    <div className="bc-launch-art" aria-hidden="true"><i/><i/><i/></div>
    <header className="bc-launch-header">
      <div className="bc-brand"><span className="bc-brand-icon"><DropMark /></span> BloodConnect</div>
      {!returning && <div className="bc-language" role="group" aria-label="Language">
        <button type="button" aria-pressed={!ur} onClick={() => changeLanguage('en')}>EN</button>
        <button type="button" lang="ur" aria-pressed={ur} onClick={() => changeLanguage('ur')}>اردو</button>
      </div>}
    </header>
    <main className="bc-signature">
      <DropMark crest />
      <svg className="bc-flourish" viewBox="0 0 210 22" aria-hidden="true"><path d="M12 12C48 2 112 2 148 12"/></svg>
      <h1 lang="ur" dir="rtl">ایک قطرہ، ایک نئی زندگی</h1>
      <svg className="bc-flourish bc-flourish-bottom" viewBox="0 0 210 22" aria-hidden="true"><path d="M16 8C64 20 146 20 194 6"/><path d="M72 15C96 19 118 18 142 13"/></svg>
      {!ur && <p>One drop. A new life.</p>}
    </main>
    {returning ? <footer className="bc-launch-progress"><div className="bc-progress-track" role="progressbar" aria-label="Opening BloodConnect Home"><span/></div><p>{ur ? 'ہوم کھل رہا ہے…' : 'Opening Home…'}</p></footer> : <footer className="bc-launch-actions">
      <button className="bc-login" type="button" onClick={() => onAuth('/login')}>{ur ? 'لاگ ان' : 'Log In'}</button>
      <button className="bc-signup" type="button" onClick={() => onAuth('/register')}>{ur ? 'اکاؤنٹ بنائیں' : 'Sign Up'}</button>
      <small>Community Blood Donation Network</small>
    </footer>}
  </section>;
}
