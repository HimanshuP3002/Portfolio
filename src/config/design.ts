
export const designConfig = {
    colors: {
        background: "#080B14",
        foreground: "#F8FAFC",
        surface: "#111827",
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        accent: "#22D3EE",
        muted: "#94A3B8",
        border: "#1E293B",
    },

    three: {
        background: "#080B14",
        ambientLight: "#FFFFFF",
        primaryLight: "#3B82F6",
        secondaryLight: "#8B5CF6",
        accentLight: "#22D3EE",

        camera: {
            position: [0, 0, 6] as [number, number, number],
            fov: 45,
        },

        dpr: [1, 1.5] as [number, number],
    },

    animation: {
        duration: {
            fast: 0.2,
            normal: 0.4,
            slow: 0.8,
            cinematic: 1.2,
        },

        easing: [0.22, 1, 0.36, 1] as const,

        stagger: 0.08,
    },

    layout: {
        maxWidth: 1440,
        navbarHeight: 80,
    },
} as const;
