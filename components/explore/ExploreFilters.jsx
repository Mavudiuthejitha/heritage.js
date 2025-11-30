"use client";

import { useState, useEffect } from "react";

export default function ExploreFilters({ list, setFiltered }) {
    const [query, setQuery] = useState("");
    const [stateFilter, setStateFilter] = useState("All");

    useEffect(() => {
        const temp = list.filter((item) => {
            return (
                (item.state === stateFilter || stateFilter === "All") &&
                item.name.toLowerCase().includes(query.toLowerCase())
            );
        });

        setFiltered(temp);
    }, [query, stateFilter, list]);

    return (
        <div className="filter-bar">
            <input
                className="search-input"
                placeholder="Search monuments..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <select className="filter-select" onChange={(e) => setStateFilter(e.target.value)}>
                <option value="All">All States</option>
                {[...new Set(list.map((i) => i.state))].map((state) => (
                    <option key={state} value={state}>{state}</option>
                ))}
            </select>
        </div>
    );
}
