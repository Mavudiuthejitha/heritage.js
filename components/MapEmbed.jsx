"use client";

export default function MapEmbed({ place }) {
    const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;

    return (
        <div style={{ width: "100%", height: "400px", marginTop: "20px" }}>
            <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "12px" }}
                loading="lazy"
                allowFullScreen
            ></iframe>
        </div>
    );
}
