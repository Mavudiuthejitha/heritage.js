"use client";
import { monuments } from "@/data/monuments";
import { getWikiData } from "@/lib/wiki";
import { getYouTubeVideo } from "@/lib/youtube";
import { useEffect, useState } from "react";

export default function MonumentDetails({ params }) {
    const mon = monuments.find((m) => m.id === params.id);
    const [wiki, setWiki] = useState({});
    const [video, setVideo] = useState(null);

    useEffect(() => {
        async function load() {
            const w = await getWikiData(mon.name);
            const yt = await getYouTubeVideo(mon.name + " history");
            setWiki(w);
            setVideo(yt);
        }
        load();
    }, []);

    return (
        <section className="container" style={{ padding: "20px 0" }}>

            {/* HERO SECTION */}
            <div className="hero">
                {video ? (
                    <iframe
                        src={video}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <img src={mon.image} />
                )}
            </div>

            <h1>{mon.name}</h1>
            <p className="tags">{wiki.tags?.join(" · ")}</p>

            {/* HISTORY */}
            <div className="section">
                <h2>History</h2>
                <p>{wiki.extract || "No history available."}</p>
            </div>

            {/* TIMINGS */}
            <div className="section">
                <h2>Timings</h2>
                <p>Open all days – 6:00 AM to 6:00 PM</p>
            </div>

            {/* MAP */}
            <div className="section">
                <h2>Location</h2>
                <iframe
                    className="map"
                    src={`https://www.google.com/maps?q=${mon.lat},${mon.lng}&z=14&output=embed`}
                ></iframe>
            </div>

            {/* NEARBY */}
            <div className="section">
                <h2>Nearby Places</h2>

                <div className="nearby-list">
                    {monuments
                        .filter((m) => m.id !== mon.id)
                        .slice(0, 4)
                        .map((n) => (
                            <a key={n.id} href={`/monument/${n.id}`} className="nearby-card">
                                <img src={n.image} />
                                <p>{n.name}</p>
                            </a>
                        ))}
                </div>
            </div>

            <style jsx>{`
        .hero iframe,
        .hero img {
          width: 100%;
          height: 420px;
          border-radius: 20px;
          object-fit: cover;
        }
        .section {
          margin-top: 40px;
        }
        .map {
          width: 100%;
          height: 300px;
          border-radius: 15px;
        }
        .nearby-list {
          display: flex;
          gap: 20px;
          overflow-x: auto;
        }
        .nearby-card {
          min-width: 160px;
          background: white;
          padding: 10px;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.1);
        }
        .nearby-card img {
          width: 100%;
          height: 100px;
          border-radius: 8px;
          object-fit: cover;
        }
      `}</style>

        </section>
    );
}
