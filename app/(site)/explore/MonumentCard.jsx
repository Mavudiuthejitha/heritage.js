export default function MonumentCard({ item, onQuickView }) {
    if (!item) return null;

    // FIX: no more undefined crash
    const imageSrc =
        item?.image ||
        item?.thumbnail ||
        item?.image360?.[0] ||
        "/placeholder.jpg";

    return (
        <div className="card explore-card">
            <div className="card-img-wrap" onClick={onQuickView}>
                <img
                    src={imageSrc}
                    alt={item?.name || "Monument"}
                    className="card-img"
                    style={{ width: "100%", borderRadius: "10px" }}
                />
            </div>

            <h3 className="card-title">{item?.name}</h3>
            <p className="card-text">
                {item?.short || item?.description || "No description available."}
            </p>
        </div>
    );
}