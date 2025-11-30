"use client";

export default function SafeImage({ src, alt, className }) {
    return (
        <img
            src={src}
            alt={alt}
            className={className}
            loading="lazy"
            onError={(e) => {
                e.target.src = "/fallback.jpg";
            }}
        />
    );
}
