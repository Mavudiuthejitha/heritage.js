import TourCard from "@/components/tours/TourCard";
import { get360Panoramas } from "@/lib/get360";

const places = [
    "Taj Mahal",
    "Qutub Minar",
    "Hampi",
    "Charminar",
];

export default async function VirtualToursPage() {

    const tours = await Promise.all(
        places.map(async (name) => {
            let images = [];

            try {
                images = await get360Panoramas(name);
            } catch {
                images = [];
            }

            return {
                id: name.toLowerCase().replace(/\s+/g, "-"),
                name,
                thumbnail: images[0] || "/fallback.jpg",
                image360: images[0] || "/fallback.jpg",
            };
        })
    );

    return (
        <section className="container" style={{ padding: "40px 0" }}>
            <h1>Virtual Tours</h1>

            <div className="card-grid">
                {tours.map((tour) => (
                    <TourCard key={tour.id} tour={tour} />
                ))}
            </div>
        </section>
    );
}
