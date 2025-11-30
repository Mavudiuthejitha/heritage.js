"use client";

import { useEffect, useRef } from "react";

export default function Viewer360({ images = [] }) {
    const containerRef = useRef(null);

    useEffect(() => {
        async function loadViewer() {
            // Load THREE globally
            const THREE = await import("three");
            window.THREE = THREE;

            // Now load Panolens AFTER THREE is global
            const PANOLENS = (await import("panolens")).default;

            if (!containerRef.current || images.length === 0) return;

            containerRef.current.innerHTML = "";

            const viewer = new PANOLENS.Viewer({
                container: containerRef.current,
                autoHideInfospot: false,
            });

            const scenes = images.map(img => new PANOLENS.ImagePanorama(img));

            // Auto-next scene hotspots
            scenes.forEach((scene, i) => {
                if (i < scenes.length - 1) {
                    const spot = new PANOLENS.Infospot();
                    spot.position.set(2000, 0, -1500);
                    spot.addHoverText(`Next view →`);
                    spot.addEventListener("click", () => viewer.setPanorama(scenes[i + 1]));
                    scene.add(spot);
                }
            });

            scenes.forEach(s => viewer.add(s));
        }

        loadViewer();
    }, [images]);

    return (
        <div
            ref={containerRef}
            style={{ width: "100%", height: "70vh", borderRadius: "12px" }}
        />
    );
}
