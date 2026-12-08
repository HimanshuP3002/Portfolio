
import {
    Sparkles,
    ArrowUpRight,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import SocialLinks from "@/components/contact/SocialLinks";

export default function Contact() {
    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >

            {/* Ambient lighting */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[150px]"
            />

            <div className="container-custom">

                <SectionHeading
                    headingId="contact-heading"
                    label="08 / CONNECT"
                    title="Let's Build Something"
                    highlight="Extraordinary."
                    description="Have an idea, an opportunity or an interesting challenge? I'd love to hear from you. Let's turn meaningful ideas into practical digital experiences."
                />

                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">

                    <ContactForm />

                    <ContactInfo />

                </div>

                <SocialLinks />

                {/* Final collaboration banner */}

                <div className="relative isolate mt-16 overflow-hidden rounded-[28px] border border-primary/15 bg-surface/60 px-6 py-10 text-center sm:px-12 sm:py-14">

                    <div
                        aria-hidden="true"
                        className="grid-background absolute inset-0 -z-10 opacity-30"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]"
                    />

                    <Sparkles
                        size={32}
                        className="mx-auto text-accent"
                    />

                    <h3 className="mt-6 font-display text-3xl font-bold sm:text-4xl">

                        Great Ideas Begin With

                        <span className="gradient-text">
                            {" "}a Conversation.
                        </span>

                    </h3>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted">
                        Whether you are a recruiter,
                        a potential collaborator or someone
                        passionate about technology, feel
                        free to reach out.
                    </p>

                    <a
                        href="#projects"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-6 py-3 text-sm font-medium text-blue-300 transition-colors hover:bg-primary/20"
                    >
                        Explore My Work

                        <ArrowUpRight size={17} />
                    </a>

                </div>

            </div>

        </section>
    );
}
