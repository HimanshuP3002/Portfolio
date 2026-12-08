
export type CertificateCategory =
    | "certification"
    | "programming"
    | "workshop"
    | "achievement";

export type CertificateIcon =
    | "computer"
    | "python"
    | "java"
    | "database"
    | "code"
    | "trophy";

export interface Certificate {
    id: string;
    title: string;
    shortName: string;

    category: CertificateCategory;
    icon: CertificateIcon;
    color: string;

    issuer?: string;
    issuedDate?: string;
    credentialId?: string;

    description: string;
    skills: string[];

    image: {
        src: string;
        alt: string;
        available: boolean;
    };

    links?: {
        verification?: string;
        download?: string;
    };
}

export interface CertificateCategoryItem {
    id: CertificateCategory | "all";
    label: string;
}
