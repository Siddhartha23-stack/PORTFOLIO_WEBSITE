import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { CONTACT, INTRO } from '../data/portfolio';

interface ContactOverlayProps {
  visible: boolean;
}

export const ContactOverlay: FC<ContactOverlayProps> = ({ visible }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const subject = `Portfolio enquiry from ${name || 'a visitor'}`;
    const body = `${message}\n\nFrom: ${name || 'Portfolio visitor'}\nReply to: ${email || 'not provided'}`;
    const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setNote('Your email client should now be open with the message pre-filled.');
  };

  return (
    <section className={`chamber${visible ? ' chamber--visible' : ''}`} aria-hidden={!visible}>
      <div className="chamber__card">
        <span className="chamber__eyebrow">FINAL DESTINATION</span>
        <h2 className="chamber__name">{INTRO.fullName.toUpperCase()}</h2>
        <p className="chamber__closing">{CONTACT.closing}</p>

        <dl className="chamber__links">
          <div>
            <dt>EMAIL</dt>
            <dd>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </dd>
          </div>
          <div>
            <dt>GITHUB</dt>
            <dd>
              <a href={CONTACT.github} target="_blank" rel="noreferrer">
                Siddhartha23-stack
              </a>
            </dd>
          </div>
          <div>
            <dt>LINKEDIN</dt>
            <dd>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                nimmanagoti-siddhartha
              </a>
            </dd>
          </div>
          <div>
            <dt>RESUME</dt>
            <dd>
              <a href={CONTACT.resume} target="_blank" rel="noreferrer">
                Download PDF
              </a>
            </dd>
          </div>
        </dl>

        <form className="chamber__form" onSubmit={handleSubmit}>
          <h3>Send a message</h3>
          <label>
            <span>Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
            />
          </label>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell me about your project"
              rows={3}
              required
            />
          </label>
          <button type="submit">SEND MESSAGE</button>
          {note && <p className="chamber__note">{note}</p>}
        </form>
      </div>
    </section>
  );
};