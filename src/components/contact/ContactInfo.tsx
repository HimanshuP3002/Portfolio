
import {
    BriefcaseBusiness,
    Code2,
    Users,
    Globe,
    MapPin,
    Mail,
    ArrowUpRight,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import LocalTime from "./LocalTime";

import { contactConfig } from "@/config/contact";

const opportunityIcons = [
    BriefcaseBusiness,
    Code2,
    Users,
    Globe,
];

export default function ContactInfo() {
    return (
        <div className="flex h-full flex-col gap-5">

            <BentoCard glow="green">

                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">

                    <span className="relative flex h-2 w-2">

                        {contactConfig.availability && (
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                        )}

                        <span className="relative h-2 w-2 rounded-full bg-emerald-400" />

                    </span>

                    {contactConfig.availability
                        ? "Open to Opportunities"
                        : "Currently Unavailable"}

                </div>

                <h3 className="mt-6 font-display text-3xl font-semibold">
                    Let&apos;s Work Together.
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    I am interested in meaningful
                    opportunities to learn, collaborate
                    and build practical software solutions.
                </p>

                <div className="mt-7 space-y-3">

                    {contactConfig.opportunities.map(
                        (opportunity, index) => {
                            const Icon =
                                opportunityIcons[index] ?? Globe;

                            return (
                                <div
                                    key={opportunity}
                                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-background/30 p-3"
                                >
                                    <Icon
                                        size={19}
                                        className="shrink-0 text-emerald-400"
                                    />

                                    <span className="text-sm">
                                        {opportunity}
                                    </span>
                                </div>
                            );
                        }
                    )}

                </div>

            </BentoCard>

            <BentoCard glow="cyan">

                <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                        <MapPin size={21} />
                    </div>

                    <div>
                        <p className="font-display text-lg font-semibold">
                            {contactConfig.location}
                        </p>

                        <p className="mt-1 text-xs text-muted">
                            Available for remote collaboration
                        </p>
                    </div>

                </div>

                <div className="my-6 border-t border-white/10" />

                <LocalTime />

            </BentoCard>

            {contactConfig.email && (
                <BentoCard glow="violet">

                    <div className="flex items-center gap-3">
                        <Mail
                            size={22}
                            className="text-violet-400"
                        />

                        <h3 className="font-display text-xl">
                            Direct Email
                        </h3>
                    </div>

                    <a
                        href={`mailto:${contactConfig.email}`}
                        className="mt-5 inline-flex max-w-full items-center gap-2 break-all text-sm text-blue-300 hover:text-blue-200"
                    >
                        {contactConfig.email}

                        <ArrowUpRight
                            size={16}
                            className="shrink-0"
                        />
                    </a>

                </BentoCard>
            )}

        </div>
    );
}
