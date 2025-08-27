import { CardCarousel } from "../ui/card-carousel";
import img1 from "../assets/heroimage.jpg";
import img2 from "../assets/SilkSaree.jpg";
import img3 from "../assets/Suit.jpg";

export default function CuratedCarousel() {
    const images = [
        { src: img1, alt: "Look 1", caption: "Handwoven Silk", sub: "Timeless drape" },
        { src: img2, alt: "Look 2", caption: "Banarasi Elegance", sub: "Rich zari work" },
        { src: img3, alt: "Look 3", caption: "Cotton Comfort", sub: "Everyday chic" },
    ];

    return (
        <section className="py-12 bg-gradient-to-b from-[#fdf7f5] to-[#fffaf8]">
            <div className="container">
                {/* header */}
                <div className="mb-6 flex flex-col items-center gap-2 text-center">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                        Curated for You
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base">
                        Handpicked looks loved by our customers
                    </p>

                    <button
                        className="mt-2 inline-flex items-center gap-2 rounded-full border px-4 py-2
                       bg-white text-slate-800 hover:bg-[color:var(--brand-600)]
                       hover:text-white active:bg-[color:var(--brand-700)] transition"
                        onClick={() => (window.location.href = "/collections")}
                    >
                        View All Collections <span aria-hidden>↗</span>
                    </button>
                </div>

                {/* framed carousel card */}
                <div className="mx-auto max-w-5xl rounded-[24px] border bg-white shadow-sm p-6">
                    <CardCarousel
                        images={images}
                        autoplayDelay={2600}
                        showPagination
                        showNavigation
                        className="mt-2"
                    />
                </div>
            </div>
        </section>
    );
}
