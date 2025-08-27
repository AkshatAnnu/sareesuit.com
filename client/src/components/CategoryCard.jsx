import { Link } from "react-router-dom";

/**
 * Props:
 *  - to: string
 *  - title: string
 *  - subtitle?: string
 *  - img: string               // main image
 *  - hoverImg?: string         // second image (shown on hover)
 *  - className?: string        // optional extra classes on wrapper
 */
export default function CategoryCard({
    to,
    title,
    subtitle = `Explore ${title.toLowerCase()}`,
    img,
    hoverImg,
    className = "",
}) {
    return (
        <Link to={to} className={`group block ${className}`}>
            {/* IMAGE CARD */}
            <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden border border-slate-200/70 shadow-sm">
                {/* base image */}
                {img && (
                    <img
                        src={img}
                        alt={title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                        style={{ objectPosition: "50% 30%" }}
                    />
                )}
                {/* hover image */}
                {hoverImg && (
                    <img
                        src={hoverImg}
                        alt={`${title} alternate`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{ objectPosition: "50% 30%" }}
                    />
                )}
                {/* soft overlay for polish */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none" />
            </div>

            {/* CONTENT BOX (outside image) */}
            <div className="mt-3 rounded-2xl bg-white border border-slate-200/70 shadow-sm p-4 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600">{subtitle}</p>
                </div>

                {/* CTA — fills on hover */}
                <span className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium
                         border border-rose-600 text-rose-700 bg-white transition-colors
                         group-hover:bg-rose-600 group-hover:text-white">
                    Shop now →
                </span>
            </div>
        </Link>
    );
}
