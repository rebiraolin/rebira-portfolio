"use client";

import { useRef, useState } from "react";
import Icon from "@/components/Icon";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/content";

const encode = encodeURIComponent;

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  /* Returns the finished email, or null while a field still needs attention. */
  const compose = () => {
    if (!form.current?.reportValidity()) return null;
    const data = new FormData(form.current);
    const name = String(data.get("name")).trim();
    return {
      subject: `Message from ${name} through your portfolio`,
      body: `${String(data.get("message")).trim()}\n\n${name}\n${String(data.get("email")).trim()}`,
    };
  };

  const openGmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mail = compose();
    if (!mail) return;
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encode(EMAIL)}&su=${encode(mail.subject)}&body=${encode(mail.body)}`,
      "_blank",
      "noopener"
    );
    setStatus("Gmail opened in a new tab with your message. Press Send there to finish.");
  };

  const openMailApp = () => {
    const mail = compose();
    if (!mail) return;
    window.location.href = `mailto:${EMAIL}?subject=${encode(mail.subject)}&body=${encode(mail.body)}`;
    setStatus("Your email app should open with your message. If nothing happens, use Gmail or copy my address.");
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus(`Copied ${EMAIL}`);
    } catch {
      setStatus(`My address is ${EMAIL}`);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-24"
    >
      <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 id="contact-title" className="text-4xl font-bold sm:text-6xl">
            Contact
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg">
            Write to me about a job, an internship, a master&apos;s program
            or a project.
          </p>
          <ul className="mt-6 space-y-1">
            <li className="flex flex-wrap items-center gap-x-4">
              <a href={`mailto:${EMAIL}`} className="link icon-link break-all py-2">
                <Icon name="mail" />
                {EMAIL}
              </a>
              <button type="button" onClick={copyAddress} className="link cursor-pointer py-2">
                Copy
              </button>
            </li>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener" className="link icon-link py-2">
                <Icon name="linkedin" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={GITHUB} target="_blank" rel="noopener" className="link icon-link py-2">
                <Icon name="github" />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form ref={form} onSubmit={openGmail} className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-medium">Your name</span>
            <input name="name" required autoComplete="name" className="field" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-medium">Your email</span>
            <input name="email" type="email" required autoComplete="email" className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block font-medium">Message</span>
            <textarea name="message" required rows={6} className="field" />
          </label>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" className="btn btn-solid">
              Open in Gmail
            </button>
            <button type="button" onClick={openMailApp} className="btn">
              Open in my email app
            </button>
          </div>
          <p role="status" className="min-h-6 sm:col-span-2">
            {status}
          </p>
        </form>
      </div>
      <footer className="wrap mt-16 text-sm text-soft">
        Built by Rebira Oli Negassa in Addis Ababa.
      </footer>
    </section>
  );
}
