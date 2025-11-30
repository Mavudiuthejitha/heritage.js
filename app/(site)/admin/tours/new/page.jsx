"use client";

import { useState } from "react";

export default function AddTour() {
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [sourceUrl, setSourceUrl] = useState("");

    async function submit() {
        const res = await fetch("/api/tours/create", {
            method: "POST",
            body: JSON.stringify({ name, location, sourceUrl }),
        });

        alert("Tour Added Successfully!");
    }

    return (
        <div className="container">
            <h1>Add New Virtual Tour</h1>

            <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
            <input placeholder="Location" onChange={(e) => setLocation(e.target.value)} />
            <input placeholder="360° Source URL" onChange={(e) => setSourceUrl(e.target.value)} />

            <button className="btn" onClick={submit}>Add Tour</button>
        </div>
    );
}
