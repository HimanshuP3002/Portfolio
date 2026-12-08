
"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentType, RefAttributes } from "react";
import dynamic from "next/dynamic";

import { useForm, useWatch } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import type ReCAPTCHAInstance from "react-google-recaptcha";
import type { ReCAPTCHAProps } from "react-google-recaptcha";

import {
    AnimatePresence,
    motion,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Send,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
    ShieldCheck,
    MessageCircle,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import {
    contactSchema,
    type ContactFormValues,
} from "@/lib/validations/contact";

import { opportunityOptions } from "@/config/contact";

import type {
    ContactResponse,
} from "@/types/contact";

const ReCAPTCHA = dynamic(
    () => import("react-google-recaptcha"),
    {
        ssr: false,
    }
) as ComponentType<
    ReCAPTCHAProps & RefAttributes<ReCAPTCHAInstance>
>;

const fieldClass =
    "contact-input min-w-0 w-full rounded-xl border border-white/10 bg-background/60 px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary/60";

const defaultValues: ContactFormValues = {
    name: "",
    email: "",
    opportunity: "general",
    subject: "",
    message: "",
    website: "",
    recaptchaToken: "",
};

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();

export default function ContactForm() {
    const recaptchaRef = useRef<ReCAPTCHAInstance>(null);
    const captchaContainerRef = useRef<HTMLDivElement>(null);
    const submissionInFlight = useRef(false);

    const reducedMotion = usePrefersReducedMotion();

    const [status, setStatus] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);
    const [verificationIssue, setVerificationIssue] = useState<{
        message: string;
        canRetry?: boolean;
    } | null>(null);
    const [loadCaptcha, setLoadCaptcha] = useState(false);

    useEffect(() => {
        const element = captchaContainerRef.current;

        if (!element) return;

        if (!("IntersectionObserver" in window)) {
            const fallbackTimer = globalThis.setTimeout(
                () => setLoadCaptcha(true),
                0
            );

            return () => globalThis.clearTimeout(fallbackTimer);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setLoadCaptcha(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: "300px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    const {
        register,
        control,
        handleSubmit,
        reset,
        setFocus,
        setValue,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues,
    });
    const recaptchaToken = useWatch({ control, name: "recaptchaToken" });

    function clearVerification(issue: typeof verificationIssue = null) {
        setValue("recaptchaToken", "");
        setVerificationIssue(issue);
    }

    function retryVerification() {
        clearVerification();
        recaptchaRef.current?.reset();
    }

    async function onSubmit(
        values: ContactFormValues
    ) {
        if (submissionInFlight.current) {
            return;
        }

        submissionInFlight.current = true;
        setStatus(null);

        try {
            const response = await fetch(
                "/api/contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(values),

                    signal: AbortSignal.timeout(30000),
                }
            );

            const result =
                (await response.json()) as ContactResponse;

            if (!response.ok || !result.success) {
                throw new Error(result.message);
            }

            setStatus({
                type: "success",
                message: result.message,
            });

            reset(defaultValues);
        } catch (error) {
            setStatus({
                type: "error",
                message:
                    error instanceof Error
                        ? error.message
                        : "Unable to send your message.",
            });
        } finally {
            retryVerification();
            submissionInFlight.current = false;
        }
    }

    function focusFirstError(
        formErrors: typeof errors
    ) {
        if (formErrors.name) setFocus("name");
        else if (formErrors.email) setFocus("email");
        else if (formErrors.opportunity) setFocus("opportunity");
        else if (formErrors.subject) setFocus("subject");
        else if (formErrors.message) setFocus("message");
        else if (formErrors.recaptchaToken) {
            captchaContainerRef.current?.focus();
        }
    }

    return (
        <BentoCard
            glow="blue"
            className="h-full"
        >
            <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <MessageCircle size={26} />
                </div>

                <div>
                    <h3 className="font-display text-2xl font-semibold">
                        Start a Conversation
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                        Tell me a little about your opportunity.
                    </p>
                </div>
            </div>

            <form
                noValidate
                aria-describedby="contact-required-note"
                onSubmit={(event) => void handleSubmit(onSubmit, focusFirstError)(event)}
                className="space-y-6"
            >
                <p id="contact-required-note" className="text-sm text-muted">
                    Fields marked with an asterisk are required.
                </p>

                <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                        <label
                            htmlFor="contact-name"
                            className="contact-label"
                        >
                            Full Name <span aria-hidden="true" className="text-red-300">*</span>
                        </label>

                        <input
                            id="contact-name"
                            autoComplete="name"
                            placeholder="Your full name"
                            maxLength={80}
                            required
                            aria-invalid={!!errors.name}
                            aria-describedby={
                                errors.name
                                    ? "contact-name-error"
                                    : undefined
                            }
                            className={fieldClass}
                            {...register("name")}
                        />

                        {errors.name && (
                            <p
                                id="contact-name-error"
                                className="contact-error"
                                role="alert"
                            >
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="contact-email"
                            className="contact-label"
                        >
                            Email Address <span aria-hidden="true" className="text-red-300">*</span>
                        </label>

                        <input
                            id="contact-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            maxLength={254}
                            required
                            aria-invalid={!!errors.email}
                            aria-describedby={
                                errors.email
                                    ? "contact-email-error"
                                    : undefined
                            }
                            className={fieldClass}
                            {...register("email")}
                        />

                        {errors.email && (
                            <p
                                id="contact-email-error"
                                className="contact-error"
                                role="alert"
                            >
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                </div>

                <div>
                    <label
                        htmlFor="contact-opportunity"
                        className="contact-label"
                    >
                        I&apos;m interested in <span aria-hidden="true" className="text-red-300">*</span>
                    </label>

                    <select
                        id="contact-opportunity"
                        required
                        aria-invalid={!!errors.opportunity}
                        className={fieldClass}
                        {...register("opportunity")}
                    >
                        {opportunityOptions.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="contact-subject"
                        className="contact-label"
                    >
                        Subject <span aria-hidden="true" className="text-red-300">*</span>
                    </label>

                    <input
                        id="contact-subject"
                        placeholder="What would you like to discuss?"
                        maxLength={120}
                        required
                        aria-invalid={!!errors.subject}
                        aria-describedby={
                            errors.subject
                                ? "contact-subject-error"
                                : undefined
                        }
                        className={fieldClass}
                        {...register("subject")}
                    />

                    {errors.subject && (
                        <p
                            id="contact-subject-error"
                            className="contact-error"
                            role="alert"
                        >
                            {errors.subject.message}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="contact-message"
                        className="contact-label"
                    >
                        Your Message <span aria-hidden="true" className="text-red-300">*</span>
                    </label>

                    <textarea
                        id="contact-message"
                        rows={6}
                        maxLength={2000}
                        required
                        placeholder="Tell me about your project, idea or opportunity..."
                        aria-invalid={!!errors.message}
                        aria-describedby={
                            errors.message
                                ? "contact-message-error"
                                : undefined
                        }
                        className={`${fieldClass} min-h-36 resize-y`}
                        {...register("message")}
                    />

                    {errors.message && (
                        <p
                            id="contact-message-error"
                            className="contact-error"
                            role="alert"
                        >
                            {errors.message.message}
                        </p>
                    )}
                </div>

                {/* Hidden honeypot field */}

                <div
                    aria-hidden="true"
                    className="absolute h-0 w-0 overflow-hidden opacity-0"
                >
                    <label htmlFor="contact-website">
                        Leave this field empty
                    </label>

                    <input
                        id="contact-website"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                    />
                </div>

                <input
                    type="hidden"
                    {...register("recaptchaToken")}
                />

                {/* Bot verification */}

                <div
                    ref={captchaContainerRef}
                    role="group"
                    tabIndex={-1}
                    aria-labelledby="contact-captcha-label"
                    aria-describedby="contact-captcha-help contact-captcha-error"
                    className="recaptcha-wrapper min-h-[145px] min-w-0 flex-col items-start"
                >
                    <span id="contact-captcha-label" className="sr-only">
                        Security verification, required
                    </span>
                    <p id="contact-captcha-help" className="mb-3 text-sm text-muted">
                        Complete the security check before sending your message.
                    </p>
                    {loadCaptcha && siteKey ? (
                        <ReCAPTCHA
                            ref={recaptchaRef}
                            sitekey={siteKey}
                            theme="dark"
                            size="compact"
                            asyncScriptOnLoad={() => {
                                if (recaptchaRef.current?.getWidgetId() == null) {
                                    clearVerification({
                                        message: "Security verification could not load. Check your connection and reload the page.",
                                    });
                                }
                            }}
                            onChange={(token) => {
                                setVerificationIssue(null);
                                setValue("recaptchaToken", token ?? "", { shouldValidate: true });
                            }}
                            onExpired={() => clearVerification({
                                message: "Verification expired. Please complete the security check again.",
                                canRetry: true,
                            })}
                            onErrored={() => clearVerification({
                                message: "Security verification failed. Check your connection and try again.",
                                canRetry: true,
                            })}
                        />
                    ) : loadCaptcha ? (
                        <p id="contact-captcha-error" className="contact-error" role="alert">
                            Security verification is currently
                            unavailable.
                        </p>
                    ) : (
                        <p className="text-sm text-muted">
                            Security verification will load shortly.
                        </p>
                    )}

                    {(verificationIssue || errors.recaptchaToken) && (
                        <p id="contact-captcha-error" className="contact-error" role="alert">
                            {verificationIssue?.message ?? errors.recaptchaToken?.message}
                        </p>
                    )}

                    {verificationIssue?.canRetry && (
                        <button
                            type="button"
                            onClick={retryVerification}
                            disabled={isSubmitting}
                            className="mt-2 rounded-md px-2 py-1 text-sm font-medium text-blue-300 underline hover:text-blue-200"
                        >
                            Retry security check
                        </button>
                    )}
                </div>

                {/* Submission notification */}

                <AnimatePresence mode="wait">
                    {status && (
                        <motion.div
                            key={status.type}
                            initial={
                                reducedMotion
                                    ? false
                                    : { opacity: 0, y: 8 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            role={
                                status.type === "error"
                                    ? "alert"
                                    : "status"
                            }
                            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${status.type === "success"
                                    ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                                    : "border-red-500/25 bg-red-500/10 text-red-300"
                                }`}
                        >
                            {status.type === "success" ? (
                                <CheckCircle2
                                    size={20}
                                    className="shrink-0"
                                />
                            ) : (
                                <AlertCircle
                                    size={20}
                                    className="shrink-0"
                                />
                            )}

                            <p>{status.message}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    type="submit"
                    disabled={isSubmitting || !siteKey || !recaptchaToken}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting ? (
                        <>
                            <LoaderCircle
                                size={19}
                                className="motion-safe:animate-spin"
                            />
                            Sending Message...
                        </>
                    ) : (
                        <>
                            <Send size={18} />
                            Send Message
                        </>
                    )}
                </button>

                <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted">
                    <ShieldCheck
                        size={16}
                        className="shrink-0 text-emerald-400"
                    />

                    Your details are used to process and
                    respond to your inquiry.
                </p>
            </form>
        </BentoCard>
    );
}
