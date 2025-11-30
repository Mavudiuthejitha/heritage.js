"use client";

import { useEffect, useRef } from "react";

export default function Viewer360({ images = [] }) {
    const containerRef = useRef(null);

    useEffect(() => {
        async function start() {
            // Load THREE FIRST
            const THREE = await import("three");
            window.THREE = THREE;

            // Load the full Panolens module
            const PANOLENS = await import("panolens/build/panolens.module.js");

            if (!containerRef.current) return;

            containerRef.current.innerHTML = "";

            // Create viewer
            const viewer = new PANOLENS.Viewer({
                container: containerRef.current,
                autoHideInfospot: false,
                controlBar: true,
            });

            // Add panoramas
            images.forEach((img) => {
                const pano = new PANOLENS.ImagePanorama(img);
                viewer.add(pano);
            });
        }

        start();
    }, [images]);

    return (
        <div
            ref={containerRef}
            style={{
                width: "100%",
                height: "75vh",
                background: "#000",
                borderRadius: "10px",
            }}
        />
    );
}
