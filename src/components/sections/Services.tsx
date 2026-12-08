
import {
    ArrowUpRight,
    ArrowRight,
    Search,
    PenTool,
    Code2,
    Rocket,
    Sparkles,
    MessageCircle,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import ServiceCard from "@/components/ui/ServiceCard";

import {
    services,
    developmentProcess,
} from "@/data/services";

const processIcons = [
    Search,
    PenTool,
    Code2,
    Rocket,
];

const processColors = [
    "#60A5FA",
    "#A78BFA",
    "#22D3EE",
    "#34D399",
];

export default function Services() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="
        section-padding relative isolate
        overflow-hidden border-t border-white/5
      "
        >
            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          left-0 top-1/4 -z-10 h-96 w-96
          rounded-full bg-primary/5 blur-[150px]
        "
            />

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          bottom-0 right-0 -z-10 h-96 w-96
          rounded-full bg-secondary/5 blur-[150px]
        "
            />

            <div className="container-custom">

                {/* Section heading */}

                <SectionHeading
                    headingId="services-heading"
                    label="03 / EXPERTISE"
                    title="Turning Ideas Into"
                    highlight="Solutions."
                    description="Combining intelligent technologies, thoughtful design and practical software engineering to build meaningful digital applications."
                />

                {/* Service grid */}

                <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {services.map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            index={index}
                        />
                    ))}

                </div>

                {/* Development process */}

                <div className="mt-20 sm:mt-24">

                    <SectionHeading
                        label="HOW I APPROACH DEVELOPMENT"
                        title="From Concept to"
                        highlight="Creation."
                        description="A structured approach to understanding problems, designing solutions and building practical applications."
                        align="center"
                        className="mb-10 sm:mb-12"
                    />

                    <div className="relative">

                        {/* Desktop connecting line */}

                        <div
                            aria-hidden="true"
                            className="
                pointer-events-none absolute
                left-[12.5%] right-[12.5%]
                top-[52px] hidden h-px
                bg-linear-to-r from-primary
                via-secondary to-emerald-400
                xl:block
              "
                        />

                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                            {developmentProcess.map(
                                (step, index) => {
                                    const Icon = processIcons[index];

                                    const color = processColors[index];

                                    return (
                                        <BentoCard
                                            key={step.number}
                                            delay={index * 0.08}
                                            glow="none"
                                            className="h-full text-center"
                                        >
                                            <div className="flex h-full flex-col items-center">

                                                <div
                                                    className="
                            relative mb-6 flex
                            h-16 w-16 items-center
                            justify-center rounded-2xl
                            border
                          "
                                                    style={{
                                                        color,
                                                        borderColor: `${color}35`,
                                                        backgroundColor: `${color}10`,
                                                        boxShadow: `0 0 30px ${color}10`,
                                                    }}
                                                >
                                                    <Icon
                                                        size={28}
                                                        strokeWidth={1.6}
                                                    />

                                                    <span
                                                        className="
                              absolute -right-2 -top-2
                              flex h-6 w-6 items-center
                              justify-center rounded-full
                              border bg-background
                              font-mono text-[10px]
                            "
                                                        style={{
                                                            color,
                                                            borderColor: `${color}40`,
                                                        }}
                                                    >
                                                        {step.number}
                                                    </span>
                                                </div>

                                                <h3 className="font-display text-xl font-semibold">
                                                    {step.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                                    {step.description}
                                                </p>

                                            </div>
                                        </BentoCard>
                                    );
                                }
                            )}

                        </div>
                    </div>
                </div>

                {/* Project collaboration banner */}

                <div
                    className="
            relative isolate mt-16 overflow-hidden
            rounded-[28px] border border-primary/20
            bg-surface/80 p-7 sm:p-10 lg:p-12
          "
                >
                    {/* Decorative grid */}

                    <div
                        aria-hidden="true"
                        className="
              grid-background pointer-events-none
              absolute inset-0 -z-10 opacity-40
            "
                    />

                    {/* Ambient lighting */}

                    <div
                        aria-hidden="true"
                        className="
              pointer-events-none absolute
              -right-20 -top-32 -z-10
              h-96 w-96 rounded-full
              bg-primary/10 blur-[100px]
            "
                    />

                    <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">

                        <div>

                            <div
                                className="
                  mb-5 inline-flex items-center gap-2
                  rounded-full border border-primary/20
                  bg-primary/10 px-3 py-2
                  text-xs text-blue-300
                "
                            >
                                <Sparkles size={14} />

                                OPEN TO COLLABORATION
                            </div>

                            <h3 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
                                Have an idea
                                <span className="gradient-text">
                                    {" "}in mind?
                                </span>
                            </h3>

                            <p className="mt-5 max-w-xl leading-relaxed text-muted">
                                Whether you are exploring an AI-powered
                                application, a modern website or a
                                practical software solution, I am open
                                to discussing your project.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">

                                <a
                                    href="#contact"
                                    className="
                    inline-flex items-center gap-2
                    rounded-xl bg-primary px-6 py-3
                    text-sm font-semibold text-white
                    transition-colors hover:bg-blue-500
                  "
                                >
                                    <MessageCircle size={17} />

                                    Discuss Your Project

                                    <ArrowUpRight size={16} />
                                </a>

                                <a
                                    href="#projects"
                                    className="
                    inline-flex items-center gap-2
                    rounded-xl border border-white/10
                    bg-white/5 px-6 py-3
                    text-sm font-medium
                    transition-colors hover:bg-white/10
                  "
                                >
                                    Explore My Work

                                    <ArrowRight size={17} />
                                </a>

                            </div>
                        </div>

                        {/* Decorative collaboration graphic */}

                        <div
                            aria-hidden="true"
                            className="
                relative hidden h-52 w-52
                items-center justify-center lg:flex
              "
                        >
                            <div className="absolute inset-0 rounded-full border border-primary/15" />

                            <div className="absolute inset-4 rounded-full border border-secondary/20" />

                            <div className="absolute inset-9 rounded-full border border-dashed border-cyan-400/20" />

                            <div
                                className="
                  relative flex h-24 w-24
                  items-center justify-center
                  rounded-3xl border border-primary/30
                  bg-primary/10 text-primary
                  shadow-[0_0_60px_rgba(59,130,246,0.15)]
                "
                            >
                                <Code2
                                    size={44}
                                    strokeWidth={1.4}
                                />
                            </div>

                            <div className="absolute left-5 top-9 h-3 w-3 rounded-full bg-primary shadow-[0_0_15px_#3B82F6]" />

                            <div className="absolute bottom-8 right-5 h-3 w-3 rounded-full bg-secondary shadow-[0_0_15px_#8B5CF6]" />

                            <div className="absolute right-8 top-5 h-2 w-2 rounded-full bg-cyan-400" />

                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
