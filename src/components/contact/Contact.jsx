import { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Send } from "lucide-react";
import Section from "../layout/Section";
import GithubIcon from "../layout/GithubIcon";
import { site } from "../../data/site";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validate = (v) => ({
  ...(v.name.trim() ? {} : { name: "Please enter your name." }),
  ...(EMAIL_RE.test(v.email) ? {} : { email: "Please enter a valid email address." }),
  ...(v.message.trim().length >= 10 ? {} : { message: "Message should be at least 10 characters." }),
});
const fieldCls = "mt-2 w-full rounded-xl border border-line/80 bg-surface/45 px-4 py-3 text-sm outline-none transition-colors focus:border-accent";
const infoRow = "flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line/75 bg-surface/45 px-4 py-2.5 text-sm text-fg/90 transition-colors hover:border-accent";

function Field({ k, label, type = "text", area, value, error, disabled, onChange }) {
  const Tag = area ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={`c-${k}`} className="text-sm font-medium text-fg">{label}</label>
      <Tag id={`c-${k}`} name={k} type={area ? undefined : type} rows={area ? 5 : undefined} value={value} onChange={onChange}
        autoComplete={k === "name" || k === "email" ? k : undefined} required disabled={disabled}
        aria-invalid={Boolean(error)} aria-describedby={error ? `c-${k}-err` : undefined} className={fieldCls} />
      {error && <p id={`c-${k}-err`} role="alert" className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const [copied, setCopied] = useState(false);

  const bind = (k) => ({
    k,
    value: values[k],
    error: errors[k],
    disabled: status === "sending",
    onChange: (e) => {
      const nextValues = { ...values, [k]: e.target.value };
      setValues(nextValues);
      setErrors((current) =>
        Object.keys(current).length ? validate(nextValues) : current,
      );
      if (status === "sent" || status === "error") setStatus("idle");
    },
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (WEB3FORMS_KEY) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio message from ${values.name}`,
            from_name: values.name,
            email: values.email,
            message: values.message,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus("sent");
          setValues({ name: "", email: "", message: "" });
          return;
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Message from ${values.name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("mailto");
  };

  return (
    <Section id="contact" index="07" label="CONTACT" title="Let's build something." wide>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-box flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Direct channels
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
              I'm open to software development internships, collaborative projects, and connecting with teams in technology.
            </p>
            <ul className="mt-6 space-y-2.5">
              <li className={infoRow}>
                <a className="inline-flex min-w-0 items-center gap-3 truncate hover:text-accent" href={`mailto:${site.email}`}>
                  <Mail size={17} className="shrink-0 text-accent" />
                  <span className="truncate">{site.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-fg"
                >
                  {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </li>
              <li>
                <a className={infoRow} href={site.github} target="_blank" rel="noreferrer">
                  <span className="inline-flex items-center gap-3">
                    <GithubIcon size={17} />
                    <span>GitHub</span>
                  </span>
                  <span className="font-mono text-xs text-muted">@anthrowareen</span>
                </a>
              </li>
              <li>
                <a className={infoRow} href={site.telegram} target="_blank" rel="noreferrer">
                  <span className="inline-flex items-center gap-3">
                    <Send size={17} className="text-accent" />
                    <span>Telegram</span>
                  </span>
                  <span className="font-mono text-xs text-muted">@NGORN_SIVGECH</span>
                </a>
              </li>
              {site.linkedin && (
                <li>
                  <a className={infoRow} href={site.linkedin} target="_blank" rel="noreferrer">
                    <span className="inline-flex items-center gap-3">
                      <ArrowUpRight size={17} className="text-accent" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="font-mono text-xs text-muted">Profile</span>
                  </a>
                </li>
              )}
              <li className={infoRow}>
                <span className="inline-flex items-center gap-3">
                  <MapPin size={17} className="text-accent" />
                  <span>{site.location}</span>
                </span>
                <span className="font-mono text-xs text-muted">UTC+7</span>
              </li>
            </ul>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="glass-box min-w-0 space-y-4 rounded-2xl p-5 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Send a message
          </p>
          <Field label="Name" {...bind("name")} />
          <Field label="Email" type="email" {...bind("email")} />
          <Field label="Message" area {...bind("message")} />
          <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
            {status === "sending" ? (
              <>
                Sending...
                <Loader2 size={16} className="animate-spin" />
              </>
            ) : (
              <>
                Send Message
                <Send size={16} />
              </>
            )}
          </button>
          <p className="text-xs text-muted">
            {WEB3FORMS_KEY
              ? "Your message is delivered directly to my inbox."
              : "Opens your email app with the message pre-filled; nothing is stored on a server."}
          </p>
          {status === "sent" && (
            <p role="status" className="text-sm font-medium text-accent">
              Thanks for reaching out — your message has been sent!
            </p>
          )}
          {status === "mailto" && (
            <p role="status" className="text-sm font-medium text-accent">
              Your email app should now be open. Press send there to deliver the message.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm text-red-500">
              Could not send right now. Please email me directly at {site.email}.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
