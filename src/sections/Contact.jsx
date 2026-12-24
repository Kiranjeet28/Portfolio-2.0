import { useState } from 'react';

const address = 'kiranjeetkour144@gmail.com';
export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the address above to copy it manually.');
    }
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();
    if (!name || !message) {
      setStatus('Please enter your name and a message.');
      return;
    }
    setBusy(true);
    setStatus('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website: data.get('website') }),
      });
      if (response.status === 429) {
        setStatus('Please wait a minute before sending another message.');
        return;
      }
      if (!response.ok || !(await response.json()).sent) throw new Error();
      form.reset();
      setStatus('Thanks for reaching out. Your message was sent.');
    } catch {
      setStatus('Your message was not sent. Please email me directly using the address on this page.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="c-space my-20">
      <div className="connect-panel">
        <div className="min-w-0">
          <h2 id="contact-heading" className="font-bold tracking-tight text-white text-4xl sm:text-5xl">
            Let's connect<span className="text-purple-400">.</span>
          </h2>
          <p className="mt-5 max-w-md text-neutral-300 leading-7">
            Hiring for a software or business development role? Have a project in mind?
            Tell me about your team and what you want to build.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <a className="text-purple-200 hover:underline text-sm sm:text-base break-all" href={'mailto:' + address}>{address}</a>
            <button type="button" onClick={copyAddress} aria-label="Copy email address"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10">
              <img src="/assets/copy.svg" alt="" width="18" height="18" />
            </button>
          </div>
          <p role="status" className="text-sm text-purple-200">{copyStatus}</p>
          <div className="flex flex-wrap gap-5 mt-6">
            <a className="connect-social" href="https://www.linkedin.com/in/kiranjeet28/" target="_blank" rel="noreferrer">
              <img src="/assets/LinkedIn.png" alt="" /> LinkedIn &#8599;
            </a>
            <a className="connect-social" href="https://github.com/kiranjeet28" target="_blank" rel="noreferrer">
              <img src="/assets/github.svg" alt="" /> GitHub &#8599;
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-4 min-w-0">
          <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
          <label>Your name
            <input name="name" autoComplete="name" required maxLength={80} placeholder="Full name" />
          </label>
          <label>Email address
            <input name="email" autoComplete="email" type="email" required maxLength={254} placeholder="you@example.com" />
          </label>
          <label>Message
            <textarea name="message" rows={4} required maxLength={3000}
              placeholder="Tell me about the role or project..." />
          </label>
          <button className="action primary" disabled={busy} type="submit">
            {busy ? 'Sending...' : 'Send message'} &#8599;
          </button>
          <p role="status" className="text-sm text-neutral-300">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}

