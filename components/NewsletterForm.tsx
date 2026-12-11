'use client';

import { useId, useState, type FormEvent } from 'react';

export function NewsletterForm() {
  const [state, setState] = useState<'idle' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const id = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const value = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      event.preventDefault();
      setState('error');
      setMessage('Write an email address with an @, like name@example.com.');
      return;
    }
    setState('idle');
    setMessage('Opening your mail app to send the request.');
  };

  return (
    <form
      className="news"
      action="mailto:studio@ostrelle.example"
      method="post"
      encType="text/plain"
      onSubmit={submit}
      noValidate
    >
      <label className="t-label" htmlFor={`${id}-email`}>
        The studio letter
      </label>
      <div className="news__row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com…"
          spellCheck={false}
          aria-invalid={state === 'error'}
          aria-describedby={`${id}-status`}
          onChange={() => {
            if (state !== 'idle') {
              setState('idle');
              setMessage('');
            }
          }}
        />
        <button className="btn btn--secondary" type="submit">
          Join
        </button>
      </div>
      <p className={`news__status${state === 'error' ? ' is-error' : ''}`} id={`${id}-status`} role="status">
        {message || 'This form opens an email; no mailing list is connected.'}
      </p>
    </form>
  );
}
