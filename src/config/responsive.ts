
export const breakpoints = {
    mobile: 480,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
    ultrawide: 2560,
} as const;

export const mediaQueries = {
    smallMobile: "(max-width: 479px)",
    mobile: "(max-width: 767px)",
    tablet: "(min-width: 768px) and (max-width: 1023px)",
    desktop: "(min-width: 1024px)",
    largeDesktop: "(min-width: 80rem)",
    touchDevice: "(pointer: coarse)",
    hoverDevice: "(hover: hover) and (pointer: fine)",
    reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;
