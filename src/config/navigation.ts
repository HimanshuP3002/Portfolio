
export interface NavigationItem {
    label: string;
    href: string;
    id: string;
}

export const navigationItems: NavigationItem[] = [
    {
        label: "Home",
        href: "/#home",
        id: "home",
    },
    {
        label: "About",
        href: "/#about",
        id: "about",
    },
    {
        label: "Skills",
        href: "/#skills",
        id: "skills",
    },
    {
        label: "Services",
        href: "/#services",
        id: "services",
    },
    {
        label: "Work",
        href: "/#projects",
        id: "projects",
    },
    {
        label: "Journey",
        href: "/#journey",
        id: "journey",
    },
    {
        label: "Contact",
        href: "/#contact",
        id: "contact",
    },
];
