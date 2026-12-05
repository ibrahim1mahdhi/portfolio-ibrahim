"use client";

import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string }
  | { kind: "no-backend"; mailto: string };

const empty: Fields = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) errors.subject = "Please add a short subject.";
  if (f.message.trim().length < 20) errors.message = "Your message should be at least 20 characters.";
  return errors;
}

function buildMailto(f: Fields) {
  const body = `${f.message.trim()}\n\n— ${f.name.trim()} (${f.email.trim()})`;
  return `mailto:${personal.email}?subject=${encodeURIComponent(f.subject.trim())}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (key: keyof Fields) => (value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    // No backend configured: be explicit and hand off to the visitor's email client.
    if (!personal.contactFormEndpoint) {
      setStatus({ kind: "no-backend", mailto: buildMailto(fields) });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(personal.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus({ kind: "sent" });
      setFields(empty);
    } catch {
      setStatus({
        kind: "error",
        message: `Your message could not be sent. Please try again or email me directly at ${personal.email}.`,
      });
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Name" error={errors.name}>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name")(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field id={`${id}-email`} label="Email" error={errors.email}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email")(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={inputClass(!!errors.email)}
          />
        </Field>
        <Field id={`${id}-subject`} label="Subject" error={errors.subject} className="sm:col-span-2">
          <input
            id={`${id}-subject`}
            name="subject"
            value={fields.subject}
            onChange={(e) => update("subject")(e.target.value)}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? `${id}-subject-error` : undefined}
            className={inputClass(!!errors.subject)}
          />
        </Field>
        <Field id={`${id}-message`} label="Message" error={errors.message} className="sm:col-span-2">
          <textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            value={fields.message}
            onChange={(e) => update("message")(e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            className={cn(inputClass(!!errors.message), "h-auto resize-y py-3")}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-xs text-subtle">All fields are required.</p>
      </div>

      <div aria-live="polite" className="empty:hidden mt-6">
        {status.kind === "sent" && (
          <Notice tone="success" icon={<CheckCircle2 />}>
            Thanks — your message has been sent. I&apos;ll get back to you soon.
          </Notice>
        )}
        {status.kind === "error" && (
          <Notice tone="error" icon={<AlertCircle />}>
            {status.message}
          </Notice>
        )}
        {status.kind === "no-backend" && (
          <Notice tone="info" icon={<Mail />}>
            <p>
              Your message looks good. Direct sending from this site isn&apos;t enabled yet, so it hasn&apos;t been sent.
              Open it in your email app to send it to {personal.email}.
            </p>
            <a href={status.mailto} className={buttonClasses({ variant: "secondary", size: "sm", className: "mt-3" })}>
              <Mail /> Open in email app
            </a>
          </Notice>
        )}
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "block h-11 w-full rounded-lg border bg-background px-3.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
    invalid ? "border-red-500/70" : "border-border hover:border-border-strong",
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Notice({
  tone,
  icon,
  children,
}: {
  tone: "success" | "error" | "info";
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const styles = {
    success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    error: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
    info: "border-primary/30 bg-primary-soft text-foreground",
  }[tone];
  return (
    <div role="status" className={cn("flex gap-3 rounded-lg border p-4 text-sm leading-relaxed", styles)}>
      <span className="mt-0.5 shrink-0 [&_svg]:size-4">{icon}</span>
      <div>{children}</div>
    </div>
  );
}
