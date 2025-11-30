export async function get360Source(url) {
    // Detect source type
    if (url.includes("360cities")) {
        return {
            image: url,
            embed: url,
            thumb: `${url}/thumbnail.jpg`
        };
    }

    if (url.includes("google.com/maps/")) {
        return {
            image: `https://maps.googleapis.com/maps/api/streetview?size=2048x1024&location=${url}`,
            embed: url,
            thumb: `https://maps.googleapis.com/maps/api/streetview?size=400x200&location=${url}`
        };
    }

    // fallback
    return {
        image: url,
        embed: url,
        thumb: url
    };
}
