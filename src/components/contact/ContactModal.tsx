"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, Check, Loader2, Send, X } from "lucide-react";
import { contactSchema } from "@/lib/validations/contact";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  message?: string;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  const handleClose = () => {
    if (isSubmitting) return;
    setFieldErrors({});
    setServerError(null);
    setIsSuccess(false);
    onClose();
  };

  const handleResetAndClose = () => {
    setName("");
    setMessage("");
    setFieldErrors({});
    setServerError(null);
    setIsSuccess(false);
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    const parsed = contactSchema.safeParse({ name, message });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flattened.name?.[0],
        message: flattened.message?.[0],
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || "Unable to send your message. Please try again."
        );
        return;
      }

      setName("");
      setMessage("");
      setIsSuccess(true);
    } catch {
      setServerError(
        "Network error while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#B7A9D6]/22 bg-[#25242E] p-6 shadow-2xl shadow-black/50"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
                  Contact
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-xl font-semibold text-[#E8E6ED]"
                >
                  Drop Me a Message
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                aria-label="Close contact modal"
                className="cursor-pointer rounded-lg border border-[#B7A9D6]/15 bg-[#17171D] p-1.5 text-[#96939F] transition-colors hover:border-[#B7A9D6]/40 hover:text-[#E8E6ED] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isSuccess ? (
              /* Clean Success Animation */
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="py-6 text-center"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: 0.05,
                  }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#B7A9D6]/40 bg-[#B7A9D6]/15 text-[#B7A9D6]"
                >
                  <Check className="h-7 w-7" />
                </motion.div>

                <h3 className="mt-4 text-lg font-semibold text-[#E8E6ED]">
                  Message Sent!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#96939F]">
                  Thank you for reaching out. Your message has been saved
                  successfully.
                </p>

                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="cursor-pointer rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-4 py-2 text-xs font-medium text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/50"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="cursor-pointer rounded-xl bg-[#B7A9D6] px-5 py-2 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5]"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Minimal Form: ONLY Name & Message */
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#E8E6ED]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    disabled={isSubmitting}
                    placeholder="Your name"
                    maxLength={80}
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/55 transition-colors focus:border-[#B7A9D6] focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#E8E6ED]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          message: undefined,
                        }));
                      }
                    }}
                    disabled={isSubmitting}
                    placeholder="Write your message here..."
                    rows={4}
                    maxLength={2000}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/55 transition-colors focus:border-[#B7A9D6] focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="cursor-pointer rounded-xl border border-[#B7A9D6]/20 bg-[#17171D] px-4 py-2.5 text-xs font-medium text-[#96939F] transition-colors hover:text-[#E8E6ED] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-5 py-2.5 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
