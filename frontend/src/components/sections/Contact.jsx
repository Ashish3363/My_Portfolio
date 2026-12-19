import emailjs from "@emailjs/browser";
import { useState } from 'react';
import Section, { BigTitle } from '../ui/Section.jsx';
import Corners from '../ui/Corners.jsx';
import { profile } from '../../data/portfolio.js';

const initial = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ state: 'error', msg: 'Please fill in all fields.' });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        state: 'error',
        msg: 'Contact form is not configured yet. Please email me directly.',
      });
      return;
    }

    setStatus({ state: 'loading', msg: '' });
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        { publicKey }
      );
      setStatus({
        state: 'success',
        msg: 'Message sent. I will get back to you soon.',
      });
      setForm(initial);
    } catch (err) {
      setStatus({
        state: 'error',
        msg: 'Could not deliver the message. Please email me directly.',
      });
    }
  };

  return (
    <Section id="contact" label="Contact">
      <div className="relative grid gap-8 bg-ink p-7 text-paper sm:p-10 md:grid-cols-2 md:gap-10">
        <Corners />
        <div className="min-w-0">
          <BigTitle>Let's build something.</BigTitle>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
            Open to full-time roles, freelance work and collaborations. Email is the fastest way to
            reach me.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex min-h-[44px] max-w-full items-center gap-1.5 border-b border-accent text-sm transition-colors hover:text-accent min-[390px]:text-base md:text-lg"
          >
            <span className="whitespace-nowrap">{profile.email}</span>
            <span aria-hidden="true" className="shrink-0">↗</span>
          </a>
          <div className="label mt-3 flex flex-wrap gap-x-4 gap-y-0 text-paper/70 sm:gap-x-6">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-accent">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-accent">
              LinkedIn ↗
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-accent">
              Resume ↗
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid content-start gap-4">
          <label className="label block text-paper/70">
            Name
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="field font-body text-base normal-case tracking-normal"
              autoComplete="name"
            />
          </label>
          <label className="label block text-paper/70">
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              className="field font-body text-base normal-case tracking-normal"
              autoComplete="email"
            />
          </label>
          <label className="label block text-paper/70">
            Message
            <textarea
              name="message"
              rows={3}
              value={form.message}
              onChange={onChange}
              className="field resize-none font-body text-base normal-case tracking-normal"
            />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status.state === 'loading'}
              className="inline-flex disabled:opacity-60"
            >
              <span className="bg-accent px-5 py-3 font-display uppercase tracking-wide text-paper">
                {status.state === 'loading' ? 'Sending...' : 'Send message'}
              </span>
              <span className="grid w-12 place-items-center bg-paper text-ink">↗</span>
            </button>
            {status.state === 'success' && <p className="text-sm text-green-700">{status.msg}</p>}
            {status.state === 'error' && <p className="text-sm text-accent">{status.msg}</p>}
          </div>
        </form>
      </div>
    </Section>
  );
}
