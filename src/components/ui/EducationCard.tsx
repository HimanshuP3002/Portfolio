
import {
    GraduationCap,
    MapPin,
    CalendarDays,
    BookOpen,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";
import { educationProfile } from "@/data/journey";

export default function EducationCard() {
    return (
        <BentoCard
            glow="blue"
            className="education-card"
        >
            <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">

                {/* Academic profile */}

                <div>

                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">

                        <GraduationCap
                            size={34}
                            strokeWidth={1.5}
                        />

                    </div>

                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        Current Education
                    </p>

                    <h3 className="font-display text-3xl font-bold sm:text-4xl">
                        {educationProfile.degree}
                    </h3>

                    <p className="mt-4 text-lg font-medium text-blue-300">
                        {educationProfile.institution}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-sm text-muted">

                        <MapPin size={16} />

                        {educationProfile.location}

                    </div>

                    <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                        {educationProfile.description}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">

                        <span className="h-2 w-2 rounded-full bg-emerald-400" />

                        {educationProfile.status}

                    </div>

                </div>

                {/* Graduation and academic focus */}

                <div className="space-y-5">

                    <div className="rounded-2xl border border-white/10 bg-background/40 p-6">

                        <div className="flex items-center gap-3 text-muted">

                            <CalendarDays size={19} />

                            <span className="font-mono text-[10px] uppercase tracking-widest">
                                Expected Graduation
                            </span>

                        </div>

                        <p className="gradient-text mt-4 font-display text-6xl font-bold">

                            {educationProfile.expectedGraduation}

                        </p>

                        <p className="mt-3 text-xs text-muted">
                            Diploma in Computer Engineering
                        </p>

                    </div>

                    <div className="rounded-2xl border border-white/10 bg-background/40 p-6">

                        <div className="mb-5 flex items-center gap-3">

                            <BookOpen
                                size={20}
                                className="text-accent"
                            />

                            <h4 className="font-display text-lg font-semibold">
                                Academic Focus
                            </h4>

                        </div>

                        <div className="flex flex-wrap gap-2">

                            {educationProfile.academicFocus.map(
                                (item) => (
                                    <span
                                        key={item}
                                        className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-xs text-muted"
                                    >
                                        {item}
                                    </span>
                                )
                            )}

                        </div>

                    </div>

                </div>

            </div>
        </BentoCard>
    );
}
