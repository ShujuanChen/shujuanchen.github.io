import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Mail",
        href: "mailto:sc2343@cam.ac.uk",
        linkTitle: "Email Shujuan Chen",
        isActive: true,
    },
    {
        name: "ResearchGate",
        href: "https://www.researchgate.net/profile/Shujuan-Chen-7",
        linkTitle: "Shujuan Chen on ResearchGate",
        isActive: true,
    },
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
