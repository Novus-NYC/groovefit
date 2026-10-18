"use client";
import { useRef, useState, type FormEvent } from "react";
import { email, inquiryInterests } from "../data";
type Props = { initialType: "class" | "organization"; initialInterest: string };
function prepare(data: FormData) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const subject = `GrooveFit ${value("type") === "organization" ? "program" : "class"} inquiry — ${value("interest")}`;
  const organization = value("organization");
  const body = `Hi Jannelle,\n\n${value("message")}\n\nInterested in: ${value("interest")}\n${organization ? `Organization: ${organization}\n` : ""}Name: ${value("name")}\nEmail: ${value("email")}\n`;
  return {
    subject,
    body,
    text: `To: ${email}\nSubject: ${subject}\n\n${body}`,
  };
}
export function InquiryForm({ initialType, initialInterest }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const preview = useRef<HTMLDetailsElement>(null);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const update = () => {
    if (form.current) setDraft(prepare(new FormData(form.current)).text);
    setStatus("");
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const next = prepare(new FormData(event.currentTarget));
    setDraft(next.text);
    setStatus(
      "Your email draft is ready. Review and send it in your email app, or use the copy option below.",
    );
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(next.subject)}&body=${encodeURIComponent(next.body)}`;
  };
  const copy = async () => {
    if (!form.current?.reportValidity()) return;
    const next = prepare(new FormData(form.current));
    setDraft(next.text);
    try {
      await navigator.clipboard.writeText(next.text);
      setStatus(
        `Message copied. Paste it into an email to ${email} and send it there.`,
      );
    } catch {
      if (preview.current) preview.current.open = true;
      setStatus(`Copy the prepared message below and send it to ${email}.`);
    }
  };
  return (
    <form
      id="inquiry-form"
      className="form"
      noValidate
      ref={form}
      onChange={update}
      onSubmit={submit}
    >
      <fieldset className="type-pick">
        <legend>I’m asking about</legend>
        <label>
          <input
            type="radio"
            name="type"
            value="class"
            defaultChecked={initialType === "class"}
          />
          <span>Classes for me</span>
        </label>
        <label>
          <input
            type="radio"
            name="type"
            value="organization"
            defaultChecked={initialType === "organization"}
          />
          <span>A program for a group</span>
        </label>
      </fieldset>
      <div className="field-row">
        <label className="field">
          <span>Your name</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label className="field">
        <span>Interested in</span>
        <select name="interest" defaultValue={initialInterest}>
          {inquiryInterests.map((interest) => (
            <option value={interest} key={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>
          Organization <i>(optional)</i>
        </span>
        <input
          name="organization"
          autoComplete="organization"
          maxLength={180}
        />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          required
          maxLength={4000}
          placeholder="What would you like to know?"
        />
      </label>
      <p className="honest">
        Your details aren’t submitted through this website. This opens a
        ready-to-send email to {email} in your email app.
      </p>
      <div className="actions">
        <button className="btn btn-pink" type="submit">
          <span>Open email draft</span>
        </button>
        <button
          className="btn btn-ghost-dark"
          type="button"
          id="copy-inquiry"
          onClick={copy}
        >
          <span>Copy message instead</span>
        </button>
      </div>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
      <details id="message-preview" ref={preview}>
        <summary>Preview the message</summary>
        <pre id="prepared-message">
          {draft || "Complete the form to prepare your message."}
        </pre>
      </details>
    </form>
  );
}
