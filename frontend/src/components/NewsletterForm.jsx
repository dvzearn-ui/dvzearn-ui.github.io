import { useState } from "react";

// Newsletter signup form (POST /api/newsletter on the backend).
export default function NewsletterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ loading: false, ok: false, err: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: false, err: "" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ loading: false, ok: true });
      setName("");
      setEmail("");
    } catch {
      setStatus({ loading: false, ok: false, err: "Something went wrong — please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name (optional)"
        aria-label="Your name (optional)"
      />
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        aria-label="Email address"
        required
      />
      <button type="submit" disabled={status.loading}>
        {status.loading ? "Joining…" : "Join the digest"}
      </button>
      {status.ok && <p className="newsletter-ok">Welcome to the digest — you'll hear from us weekly.</p>}
      {status.err && <p className="newsletter-err">{status.err}</p>}
    </form>
  );
}
