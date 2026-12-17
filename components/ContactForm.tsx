"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Status = "idle" | "submitting" | "success" | "error";

const reasons = [
  "Pharmacy question",
  "Marketing inquiry",
  "Something else",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      reason: (form.elements.namedItem("reason") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-sage bg-sage-light/50 p-8 text-center"
          >
            <p className="font-display text-xl text-pine-dark">
              Message sent
            </p>
            <p className="mt-2 font-body text-sm text-ink-soft">
              Thanks for reaching out — Iqra typically replies within one to
              two business days.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="link-grow mt-5 font-body text-sm font-medium text-pine-dark"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-line bg-white p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="font-body text-sm font-medium text-ink"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1.5 w-full rounded-lg border border-line bg-cream px-3.5 py-2.5 font-body text-sm text-ink outline-none transition-colors focus:border-pine"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-body text-sm font-medium text-ink"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 w-full rounded-lg border border-line bg-cream px-3.5 py-2.5 font-body text-sm text-ink outline-none transition-colors focus:border-pine"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reason"
                className="font-body text-sm font-medium text-ink"
              >
                What&apos;s this about?
              </label>
              <select
                id="reason"
                name="reason"
                defaultValue={reasons[0]}
                className="mt-1.5 w-full rounded-lg border border-line bg-cream px-3.5 py-2.5 font-body text-sm text-ink outline-none transition-colors focus:border-pine"
              >
                {reasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="font-body text-sm font-medium text-ink"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full rounded-lg border border-line bg-cream px-3.5 py-2.5 font-body text-sm text-ink outline-none transition-colors focus:border-pine"
                placeholder="How can Iqra help?"
              />
            </div>

            {status === "error" && (
              <p className="font-body text-sm text-amber-dark">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-full bg-pine px-6 py-3 font-body text-sm font-medium text-cream transition-colors hover:bg-pine-light disabled:opacity-60 sm:w-auto"
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
