
export interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
}

export interface FooterLinkGroup {
    title: string;
    links: FooterLink[];
}

export interface FooterTechnology {
    id: string;
    name: string;
    color: string;
    url: string;
}
