import { useState } from "react";

// Reusable form backed by a backend endpoint.
export default function ContactForm({
  title,
  subtitle,
  ctaLabel,
  endpoint = "/api/contact",
}) {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ loading: false, ok: false, err: "" });

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: false, err: "" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ loading: false, ok: true });
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        loading: false,
        ok: false,
        err: "Something went wrong — please try again.",
      });
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{title}</h2>
      {subtitle && <p className="lead">{subtitle}</p>}
      <div className="form-row">
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          value={values.subject}
          onChange={handleChange}
          placeholder="Optional"
        />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          required
        />
      </div>
      {status.ok && (
        <p className="status ok">Your message has been sent. We'll get back to you if a reply is needed.</p>
      )}
      {status.err && <p className="status err">{status.err}</p>}
      <div className="btn-row">
        <button type="submit" className="btn-primary" disabled={status.loading}>
          {status.loading ? "Sending…" : ctaLabel}
        </button>
      </div>
    </form>
  );
}
