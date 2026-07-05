import { type FormEvent, useState } from "react";
import { SweepButton } from "../SweepButton/SweepButton";

type MonolithContactProps = {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const CONTACT_ENDPOINT = "https://api.example.com/v1/contact"; // TODO: replace with real endpoint

export function MonolithContact({ onSubmit }: MonolithContactProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }

    onSubmit(event);
  };

  return (
    <section className="monolith-section monolith-reveal" id="contact">
      <div className="monolith-newsletter">
        <h2>Contact</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />

          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Let's build something together…"
            required
          />

          <SweepButton
            type="submit"
            direction="left"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </SweepButton>

          {status === "sent" && (
            <p className="monolith-contact-feedback">
              Message sent—thanks for reaching out!
            </p>
          )}
          {status === "error" && (
            <p className="monolith-contact-feedback monolith-contact-feedback--error">
              Something went wrong. Please try again later.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
