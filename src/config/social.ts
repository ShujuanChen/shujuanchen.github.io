import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/ShujuanChen",
        linkTitle: "Shujuan Chen on GitHub",
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    LinkedIn: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ResearchGate: "ResearchGate",
    ORCID: "ORCID",
    RSS: "RSS",
};
