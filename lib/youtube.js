export async function getYouTubeVideo(query) {
    const searchUrl =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(query + " history documentary");

    const res = await fetch(searchUrl);
    const html = await res.text();

    // More stable YouTube scraper (new pattern)
    const regex = /"videoId":"([a-zA-Z0-9_-]{11})"/;

    const match = html.match(regex);

    if (!match) {
        console.log("No YouTube video found for:", query);
        return null;
    }

    return `https://www.youtube.com/embed/${match[1]}`;
}
