
"use client";

import { useEffect, useState } from "react";

import { Clock3 } from "lucide-react";

export default function LocalTime() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const formatter =
            new Intl.DateTimeFormat("en-IN", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
            });

        const updateTime = () => {
            setTime(formatter.format(new Date()));
        };

        updateTime();

        const interval = window.setInterval(
            updateTime,
            1000
        );

        return () =>
            window.clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Clock3 size={21} />
            </div>

            <div>
                <p className="font-mono text-lg font-semibold tabular-nums">
                    {time || "--:--:--"}
                </p>

                <p className="mt-1 text-xs text-muted">
                    Local Time · IST (UTC +05:30)
                </p>
            </div>

        </div>
    );
}
