// app/(site)/explore/page.jsx  (or app/explore/page.jsx)
import Link from "next/link";
import Image from "next/image";
import { monuments } from "@/data/monuments";
import { getUnsplashImage } from "@/lib/unsplash";
import { getWikiData } from "@/lib/wiki";

export const revalidate = 60;

const FALLBACK_IMAGE = "/fallback.jpg";
const DESCRIPTION_FALLBACK = "No description available.";

function settledOr(value, fallback) {
  return value?.status === "fulfilled" && value.value ? value.value : fallback;
}

export default async function ExplorePage() {
  const items = await Promise.all(
    monuments.map(async (m) => {
      const [wikiSettled, imgSettled] = await Promise.allSettled([
        getWikiData(m.name),
        getUnsplashImage(m.name),
      ]);

      const wiki = settledOr(wikiSettled, { extract: DESCRIPTION_FALLBACK });
      const image = settledOr(imgSettled, FALLBACK_IMAGE);

      return {
        id: m.id,
        name: m.name,
        image: image || FALLBACK_IMAGE,
        description: (wiki && wiki.extract) ? wiki.extract : DESCRIPTION_FALLBACK,
      };
    })
  );

  return (
    <section className="explore-container mainWrapper" aria-labelledby="explore-title">
      <h1 id="explore-title" className="page-title">Explore Heritage Sites 🕌</h1>

      <div className="cards-grid" role="list">
        {items.map((mon) => (
          <Link
            key={mon.id}
            href={`/explore/${mon.id}`}
            className="card"
            prefetch={false}
            aria-label={`Open details for ${mon.name}`}
          >
            <article role="listitem" className="card-inner">
              <div className="img-wrap" aria-hidden={mon.image === FALLBACK_IMAGE ? "true" : "false"}>
                <Image
                  src={mon.image}
                  alt={mon.name}
                  width={1200}
                  height={700}
                  className="card-img"
                  style={{ objectFit: "cover", width: "100%", height: "220px" }}
                  unoptimized={true}
                  loading="lazy"
                />
              </div>

              <div className="card-content">
                <h2 className="card-title">{mon.name}</h2>
                <p className="card-desc">{mon.description.length > 160 ? `${mon.description.slice(0, 160)}…` : mon.description}</p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
