export async function getWikiData(title) {
    const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;

    const res = await fetch(endpoint);
    const data = await res.json();

    return {
        extract: data.extract || "",
        tags: data.description ? data.description.split(" ") : [],
    };
}
