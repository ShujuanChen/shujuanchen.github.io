import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "../config";

export async function GET(context: any) {
    const publications = await getCollection("publications");

    const items = publications.map((pub: any) => ({
        title: `[${pub.data.status === "preprint" ? "Preprint" : "Publication"}] ${pub.data.title}`,
        pubDate: pub.data.date,
        description: pub.data.description || `Published in ${pub.data.journal || 'Journal'}`,
        link: `/publications/${pub.id}/`,
    })).sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    return rss({
        title: SITE.title,
        description: SITE.desc,
        site: context.site || SITE.website,
        items,
    });
}
