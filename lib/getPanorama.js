export async function getPanorama(search) {
    const url =
        "https://commons.wikimedia.org/w/api.php" +
        `?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&generator=search&gsrlimit=20&gsrsearch=${encodeURIComponent(
            search + " 360 panorama"
        )}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.query) return [];

    return Object.values(data.query.pages)
        .map((p) => p.imageinfo && p.imageinfo[0]?.url)
        .filter((u) => u && (u.endsWith(".jpg") || u.endsWith(".jpeg") || u.endsWith(".png")));
}
