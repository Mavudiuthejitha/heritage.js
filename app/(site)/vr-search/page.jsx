"use client";

import { useState } from "react";
import { get360Panoramas } from "@/lib/get360";
import { getWikiInfo } from "@/lib/wiki";
import TourCard from "@/components/tours/TourCard";

export default function VRSearch() {
    const [query, setQuery] = useState("");
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(false);

    const searchVR = async () => {
        if (!query) return;

        setLoading(true);

        const [images, wiki] = await Promise.all([
            get360Panoramas(query),
            getWikiInfo(query)
        ]);

        const generatedTours = images.map((img, i) => ({
            id: i,
            name: `${query} VR View ${i + 1}`,
            thumbnail: img,
            image360: img,
            short: wiki.extract || "Panorama from Wikimedia",
            description: wiki.full || "More information unavailable.",
            hotspots: []
        }));

        setTours(generatedTours);
        setLoading(false);
    };

    return (
        <section className="container">
            <h1>Search Virtual Tours</h1>

            <div className="search-box">
                <input
                    placeholder="Search (e.g. Taj Mahal, Hampi Temple)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button onClick={searchVR}>Search</button>
            </div>

            {loading && <p>Searching…</p>}

            <div className="card-grid">
                {tours.map((tour) => (
                    <TourCard key={tour.id} tour={tour} />
                ))}
            </div>
        </section>
    );
}
