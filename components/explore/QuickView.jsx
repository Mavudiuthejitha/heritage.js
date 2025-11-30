"use client";

export default function QuickView({ item, close }) {
    return (
        <div className="modal-overlay" onClick={close}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <img src={item.image} className="modal-img" />

                <h2>{item.name}</h2>
                <p>{item.description}</p>

                <button onClick={close} className="btn">Close</button>
            </div>
        </div>
    );
}
