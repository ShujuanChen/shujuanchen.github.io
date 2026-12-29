import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About",
        subtitle: "",
        isActive: true,
    },
    publications: {
        title: "Publications",
        subtitle: "Papers on population health, transport and urban data science.",
        isActive: true,
    },
    projects: {
        title: "Code & Demos",
        subtitle: "Code and tutorials from my studies, runnable on synthetic data.",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "Education and affiliations. Print this page or save it as a PDF.",
        isActive: true,
    },
    misc: {
        title: "Miscellany",
        subtitle: "Things outside research.",
        isActive: true,
    },
};
