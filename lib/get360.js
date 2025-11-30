export async function get360Panoramas(query) {
    const url =
        "https://commons.wikimedia.org/w/api.php?" +
        new URLSearchParams({
            action: "query",
            format: "json",
            origin: "*",
            prop: "imageinfo",
            iiprop: "url",
            generator: "search",
            gsrsearch: `${query} 360 panorama`,
            gsrlimit: 10
        });

    const res = await fetch(url);
    const data = await res.json();

    if (!data.query) return [];

    return Object.values(data.query.pages)
        .map((p) => p.imageinfo?.[0]?.url)
        .filter((img) => /\.(jpg|jpeg|png)$/i.test(img));
}
