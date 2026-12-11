'use client';

import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = 'Write the name to reply to.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Write an email with an @, like name@example.com.';
    if (message.length < 10) next.message = 'Write a little more, so the studio can answer properly.';
    setErrors(next);
    if (Object.keys(next).length) {
      event.preventDefault();
      setStatus('Check the marked fields.');
      event.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setStatus('Opening your mail app with the message.');
  };

  return (
    <form
      className="form form--contact"
      action="mailto:studio@ostrelle.example"
      method="post"
      encType="text/plain"
      onSubmit={submit}
      noValidate
    >
      <div className="field">
        <label htmlFor="k-name">Name</label>
        <input
          id="k-name"
          name="name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'k-name-err' : undefined}
        />
        {errors.name ? (
          <p className="field__error" id="k-name-err">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="k-email">Email</label>
        <input
          id="k-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'k-email-err' : undefined}
        />
        {errors.email ? (
          <p className="field__error" id="k-email-err">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="k-message">Message</label>
        <textarea
          id="k-message"
          name="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'k-message-err' : undefined}
        />
        {errors.message ? (
          <p className="field__error" id="k-message-err">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">
          Send the message
        </button>
      </div>
      <p className="form__status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
