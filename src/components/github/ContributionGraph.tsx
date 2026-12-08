
"use client";

import { useState } from "react";

import {
    CalendarDays,
    Activity,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    GitHubContributionCalendar,
    GitHubContributionDay,
} from "@/types/github";

const contributionColors = {
    NONE: "#1E293B",
    FIRST_QUARTILE: "#123D35",
    SECOND_QUARTILE: "#17664D",
    THIRD_QUARTILE: "#229B69",
    FOURTH_QUARTILE: "#4ADE80",
};

interface ContributionGraphProps {
    calendar: GitHubContributionCalendar;
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "long",
        timeZone: "UTC",
    }).format(
        new Date(`${date}T00:00:00Z`)
    );
}

export default function ContributionGraph({
    calendar,
}: ContributionGraphProps) {
    const [selectedDay, setSelectedDay] =
        useState<GitHubContributionDay | null>(null);

    const days = calendar.weeks.flatMap(
        (week) => week.contributionDays
    );

    const activeDays = days.filter(
        (day) => day.contributionCount > 0
    ).length;

    const highestDailyCount = Math.max(
        0,
        ...days.map(
            (day) => day.contributionCount
        )
    );

    return (
        <BentoCard glow="green">

            <div className="flex flex-wrap items-start justify-between gap-4">

                <div>

                    <div className="flex items-center gap-3">

                        <CalendarDays
                            size={24}
                            className="text-emerald-400"
                        />

                        <h3 className="font-display text-xl font-semibold sm:text-2xl">
                            Contribution Activity
                        </h3>

                    </div>

                    <p className="mt-3 text-sm text-muted">
                        GitHub contributions over the past year.
                    </p>

                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">

                    <p className="font-display text-2xl font-bold text-emerald-400">
                        {calendar.totalContributions}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                        Total Contributions
                    </p>

                </div>

            </div>

            <div
                role="region"
                aria-label="Scrollable GitHub contribution calendar"
                tabIndex={0}
                className="horizontal-scroll mt-8 rounded-sm pb-4"
            >

                <div className="flex min-w-max gap-3">

                    <div
                        aria-hidden="true"
                        className="grid grid-rows-7 gap-1 text-[10px] text-muted"
                    >
                        <span />
                        <span>Mon</span>
                        <span />
                        <span>Wed</span>
                        <span />
                        <span>Fri</span>
                        <span />
                    </div>

                    <div
                        className="flex gap-1"
                        role="group"
                        aria-label="GitHub contribution calendar"
                    >

                        {calendar.weeks.map(
                            (week, weekIndex) => (
                                <div
                                    key={weekIndex}
                                    className="grid grid-rows-7 gap-1"
                                >

                                    {Array.from(
                                        { length: 7 },
                                        (_, dayIndex) => {
                                            const day =
                                                week.contributionDays.find(
                                                    (item) =>
                                                        new Date(
                                                            `${item.date}T00:00:00Z`
                                                        ).getUTCDay() === dayIndex
                                                );

                                            if (!day) {
                                                return (
                                                    <span
                                                        key={dayIndex}
                                                        className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                                                    />
                                                );
                                            }

                                            return (
                                                <button
                                                    key={day.date}
                                                    type="button"
                                                    aria-label={`${formatDate(day.date)}: ${day.contributionCount} contributions`}
                                                    aria-pressed={
                                                        selectedDay?.date === day.date
                                                    }
                                                    title={`${day.contributionCount} contributions on ${formatDate(day.date)}`}
                                                    onMouseEnter={() =>
                                                        setSelectedDay(day)
                                                    }
                                                    onFocus={() =>
                                                        setSelectedDay(day)
                                                    }
                                                    onClick={() =>
                                                        setSelectedDay(day)
                                                    }
                                                    className="contribution-cell h-3 w-3 rounded-[3px] border border-white/5 sm:h-3.5 sm:w-3.5"
                                                    style={{
                                                        backgroundColor:
                                                            contributionColors[
                                                            day.contributionLevel
                                                            ],
                                                    }}
                                                />
                                            );
                                        }
                                    )}

                                </div>
                            )
                        )}

                    </div>

                </div>

            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">

                <p className="min-h-5 text-xs text-muted">

                    {selectedDay
                        ? `${formatDate(selectedDay.date)}: ${selectedDay.contributionCount} contributions`
                        : "Select a day to explore activity."}

                </p>

                <div className="flex items-center gap-1.5 text-xs text-muted">

                    <span>Less</span>

                    {Object.entries(
                        contributionColors
                    ).map(([level, color]) => (
                        <span
                            key={level}
                            className="h-3 w-3 rounded-[3px]"
                            style={{
                                backgroundColor: color,
                            }}
                        />
                    ))}

                    <span>More</span>

                </div>

            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">

                <div className="rounded-xl border border-white/10 bg-background/40 p-4">

                    <Activity
                        size={20}
                        className="mb-3 text-emerald-400"
                    />

                    <p className="font-display text-2xl font-bold">
                        {activeDays}
                    </p>

                    <p className="mt-2 text-xs text-muted">
                        Active Days
                    </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-background/40 p-4">

                    <CalendarDays
                        size={20}
                        className="mb-3 text-accent"
                    />

                    <p className="font-display text-2xl font-bold">
                        {highestDailyCount}
                    </p>

                    <p className="mt-2 text-xs text-muted">
                        Highest Daily Contributions
                    </p>

                </div>

            </div>

        </BentoCard>
    );
}
