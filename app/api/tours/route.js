export async function GET() {
    return Response.json([
        {
            id: 1,
            name: "Taj Mahal 360° Tour",
            short: "Experience the Taj Mahal in stunning panoramic detail.",
            thumbnail: "https://i.imgur.com/2nCt3Sbl.jpg",
            image360: "https://www.360cities.net/image/taj-mahal-agra-india",
            description: "Full immersive panoramic tour of Taj Mahal with rotation.",
        },
        {
            id: 2,
            name: "Hampi Temple VR",
            short: "Walk through ancient Hampi ruins in 360°.",
            thumbnail: "https://i.imgur.com/tH3S8Hv.jpeg",
            image360: "https://www.360cities.net/image/hampi-temple",
            description: "Temple surroundings in full VR mode.",
        }
    ]);
}
