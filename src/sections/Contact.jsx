import { useEffect, useRef, useState } from "react";
import { email, links, linkProps } from "../data/links";
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (old browser / insecure page)
    }
  }

  const otherLinks = links.filter(({ href }) => !href.startsWith("mailto:"));

  return (
    <section className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">
        Let’s connect
      </h2>

      <p className="contact__intro">
        Hiring a frontend developer, or have a project in mind? I’m open to
        remote roles anywhere in the world, and just as happy to answer a
        question. Send me a message and I’ll get back to you within a day.
      </p>

      <div className="contact__email-row">
        <a className="contact__email" href={`mailto:${email}`}>
          {email}
        </a>
        <button type="button" className="contact__copy" onClick={copyEmail}>
          {copied ? "Copied" : "Copy email"}
        </button>
        <span className="visually-hidden" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>

      <ul className="contact__links">
        {otherLinks.map(({ label, href }) => (
          <li key={label}>
            <a className="contact__link" {...linkProps(href)}>
              {label} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
