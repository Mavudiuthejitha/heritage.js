export default function TourCard({ tour }) {
    if (!tour) return null;

    return (
        <div className="card tour-card">
            <div className="card-img-wrap">
                <img
                    src={tour.thumbnail}
                    alt={tour.name}
                    style={{ width: "100%", borderRadius: "12px" }}
                />
            </div>

            <h3 className="card-title">{tour.name}</h3>
        </div>
    );
}
