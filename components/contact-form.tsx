"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormState { name: string; email: string; message: string; }
interface FormErrors { name?: string; email?: string; message?: string; }

function validate(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required.";
  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email.";
  }
  if (!data.message.trim()) errors.message = "Message is required.";
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
    if (sendError) setSendError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSending(true);
    setSendError(null);

    try {
      await addDoc(collection(db, "messages"), {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        createdAt: serverTimestamp(),
        read: false,
      });
      setSubmitted(true);
    } catch {
      setSendError("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="py-12 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-text-primary/5">
            <motion.svg
              width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-text-primary"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <polyline points="20 6 9 17 4 12" />
            </motion.svg>
          </div>
          <p className="font-display text-[15px] font-semibold text-text-primary">
            Thanks for reaching out!
          </p>
          <p className="mt-1 text-[13px] text-text-secondary">
            I&apos;ll get back to you as soon as I can.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-text-primary">Name</label>
            <Input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" disabled={sending} />
            {errors.name && <p className="mt-1 text-[12px] text-red-400" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-text-primary">Email</label>
            <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" disabled={sending} />
            {errors.email && <p className="mt-1 text-[12px] text-red-400" role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-text-primary">Message</label>
            <Textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Tell me about your project or opportunity…" disabled={sending} />
            {errors.message && <p className="mt-1 text-[12px] text-red-400" role="alert">{errors.message}</p>}
          </div>

          {sendError && (
            <p className="text-[12px] text-red-400" role="alert">{sendError}</p>
          )}

          <Button type="submit" size="lg" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
