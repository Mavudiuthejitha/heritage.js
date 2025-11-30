import { monuments } from "@/data/monuments";
import { getWikiData } from "@/lib/wiki";
import { getYouTubeVideo } from "@/lib/youtube";
import { getPlaceImages } from "@/lib/image"; // change to "@/lib/images" if your file is named that

import HeroPlayer from "@/components/HeroPlayer";

function toYouTubeEmbed(url) {
  if (!url) return null;
  try {
    if (url.includes("youtube.com/embed/")) return url;
    const short = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (short) return `https://www.youtube.com/embed/${short[1]}`;
    const watch = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (watch) return `https://www.youtube.com/embed/${watch[1]}?rel=0`;
    return url;
  } catch (e) {
    return null;
  }
}

function estimateBudget(monument) {
  if (monument?.budgetMin && monument?.budgetMax) {
    return { min: monument.budgetMin, max: monument.budgetMax, source: "provided" };
  }
  const country = (monument?.country || "").toLowerCase();
  const isInternational = country && country !== "india";
  if (isInternational) return { min: 40000, max: 150000, source: "estimated" };
  return { min: 5000, max: 25000, source: "estimated" };
}
function formatCurrencyINR(n) {
  if (typeof n !== "number") return "-";
  const inr = n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const usdApprox = Math.round(n / 83);
  return `${inr} (~USD ${usdApprox.toLocaleString()})`;
}

export default async function MonumentDetail({ params }) {
  const monument = monuments.find((m) => m.id === params.id);
  if (!monument) return <h1>404 — Monument not found</h1>;

  const wiki = await getWikiData(monument.name);
  const videoRaw = await getYouTubeVideo(monument.name);
  const videoEmbed = toYouTubeEmbed(videoRaw);

  let gallery = [];
  try {
    const result = await getPlaceImages(monument.name);
    if (Array.isArray(result)) gallery = result;
    else if (result) gallery = [result];
  } catch (err) {
    console.error("getPlaceImages error:", err);
    gallery = [];
  }

  const budget = estimateBudget(monument);

  return (
    <main className="detail-container mainWrapper" aria-labelledby="monument-title">
      <header className="hero">
        <div className="hero-meta">
          <h1 id="monument-title" className="page-title">{monument.name}</h1>
          <p className="sub">{[monument.city, monument.state].filter(Boolean).join(" • ")}</p>
        </div>

        <div className="hero-area" id="hero-root">
          <HeroPlayer
            initialVideo={videoEmbed}
            initialImage={gallery.length > 0 ? gallery[0] : null}
            gallery={gallery}
            monumentName={monument.name}
          />
        </div>
      </header>

      <div className="layout-grid" style={{ marginTop: 18 }}>
        <section className="main-col">
          <h2 className="section-title">About</h2>
          <p className="desc">{wiki?.extract || "No information available."}</p>

          <div className="section">
            <h3 className="section-title">Location</h3>
            <div className="map-frame card" style={{ padding: 0 }}>
              <iframe
                width="100%"
                height="260"
                style={{ borderRadius: 10, border: 0 }}
                loading="lazy"
                src={`https://www.google.com/maps?q=${monument.lat},${monument.lng}&z=15&output=embed`}
                title={`${monument.name} map`}
              />
            </div>
          </div>
        </section>

        <aside className="side-col">
          <div className="card info-card budget-card" style={{ marginBottom: 14 }}>
            <strong>Estimated Travel Budget</strong>
            <p className="budget-values">
              {formatCurrencyINR(budget.min)} — {formatCurrencyINR(budget.max)}
            </p>
            <p className="budget-note">
              {budget.source === "provided"
                ? "Budget provided in data for this monument."
                : "Rough estimate. Add budgetMin/budgetMax to the monument in /data/monuments for exact values."}
            </p>
          </div>

          <div className="card info-card" style={{ marginBottom: 12 }}>
            <strong>Timings</strong>
            <p>🕒 6:00 AM – 6:00 PM</p>
          </div>

          <div className="card info-card" style={{ marginBottom: 12 }}>
            <strong>Open Days</strong>
            <p>📅 Open all days (except national holidays)</p>
          </div>

          <div className="card info-card">
            <strong>Current Weather</strong>
            <iframe
              src={`https://forecast7.com/en/${monument.lat}d${monument.lng}d/`}
              width="100%"
              height="140"
              style={{ border: "none", borderRadius: 8 }}
              loading="lazy"
              title="weather"
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
