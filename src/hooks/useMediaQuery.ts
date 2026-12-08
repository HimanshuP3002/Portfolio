
"use client";

import {
    useCallback,
    useSyncExternalStore,
} from "react";
import { mediaQueries } from "@/config/responsive";

export function useMediaQuery(
    query: string
): boolean {
    const subscribe = useCallback(
        (callback: () => void) => {
            const media = window.matchMedia(query);

            media.addEventListener(
                "change",
                callback
            );

            return () => {
                media.removeEventListener(
                    "change",
                    callback
                );
            };
        },
        [query]
    );

    const getSnapshot = useCallback(
        () => window.matchMedia(query).matches,
        [query]
    );

    return useSyncExternalStore(
        subscribe,
        getSnapshot,
        () => false
    );
}

export function usePrefersReducedMotion() {
    return useMediaQuery(mediaQueries.reducedMotion);
}
