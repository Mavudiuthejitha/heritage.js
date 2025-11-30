export async function getPlaceImages(query) {
    const key = process.env.NEXT_PUBLIC_UNSPLASH_KEY;

    if (!key) {
        console.error("❌ UNSPLASH KEY MISSING IN .env.local");
        return [];
    }

    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query + " india"
    )}&orientation=landscape&per_page=8&client_id=${key}`;

    try {
        const res = await fetch(url);
        if (!res.ok) return [];

        const data = await res.json();
        return data.results?.map((img) => img.urls?.regular) || [];
    } catch (e) {
        console.error("❌ Unsplash image fetch error:", e);
        return [];
    }
}
