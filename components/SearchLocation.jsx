"use client";

import { useState } from "react";
import MapEmbed from "./MapEmbed";

export default function SearchLocation() {
    const [query, setQuery] = useState("Taj Mahal");

    return (
        <div>
            <input
                type="text"
                placeholder="Search any place..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border p-2 rounded w-full"
            />

            <MapEmbed place={query} />
        </div>
    );
}
