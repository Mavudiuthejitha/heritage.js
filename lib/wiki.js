export async function getWikiData(title) {
    try {
        const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            title
        )}`;

        const res = await fetch(endpoint, { cache: "no-store" });
        const data = await res.json();

        return {
            extract: data.extract || "No description available.",
            image: data.thumbnail?.source || null,
            description: data.description || "",
        };
    } catch (err) {
        console.error("Wiki error:", err);
        return {
            extract: "No description available.",
            image: null,
            description: "",
        };
    }
}
