export async function getUnsplashImage(query) {
    const key = process.env.NEXT_PUBLIC_UNSPLASH_KEY;

    if (!key) {
        console.log("❌ Unsplash Key Missing");
        return null;
    }

    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${key}&orientation=landscape&per_page=1`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.results?.length > 0) {
            return data.results[0].urls?.regular || null;
        } else {
            return null;
        }
    } catch (err) {
        console.log("❌ Unsplash Error:", err);
        return null;
    }
}
