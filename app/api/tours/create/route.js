import Tour from "@/models/Tour";
import { getWikiData } from "@/lib/wikiApi";
import { get360Source } from "@/lib/tourFetcher";

export async function POST(req) {
    const { name, location, sourceUrl } = await req.json();

    // fetch Wikipedia details
    const wiki = await getWikiData(name);

    // fetch 360° image automatically
    const tour360 = await get360Source(sourceUrl);

    const newTour = await Tour.create({
        name,
        location,
        description: wiki.extract || "No description available.",
        thumbnail: tour360.thumb,
        image360: tour360.image,
        embedUrl: tour360.embed,
        wikiExtract: wiki.extract,
        tags: wiki.tags,
    });

    return Response.json(newTour);
}
