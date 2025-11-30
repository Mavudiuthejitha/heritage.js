"use client";

import Viewer360 from "./Viewer360";

export default function TourViewer({ open, onClose, tour }) {
    if (!open) return null;

    return (
        <div
            className="tour-modal-bg"
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(4px)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000
            }}
        >
            <div
                className="tour-modal"
                onClick={(e) => e.stopPropagation()}
                style={{
                    width: "90%",
                    maxWidth: "900px",
                    background: "var(--card-bg)",
                    padding: "20px",
                    borderRadius: "12px"
                }}
            >
                <h2>{tour.name}</h2>

                <Viewer360 images={tour.images360} />

                <p style={{ marginTop: "12px" }}>{tour.description}</p>

                <button className="btn" onClick={onClose}>Close</button>
            </div>
        </div>
    );
}
