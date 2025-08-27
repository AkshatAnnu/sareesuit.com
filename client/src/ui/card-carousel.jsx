import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Compact Card Carousel
 * Props:
 *  - images: [{ src, alt, caption?, sub? }]
 *  - autoplayDelay?: number (ms) default 2500 (set 0/false to disable)
 *  - loop?: boolean (default true)
 *  - showPagination?: boolean (default true)
 *  - showNavigation?: boolean (default true)
 *  - className?: string
 */
export function CardCarousel({
    images = [],
    autoplayDelay = 2500,
    loop = true,
    showPagination = true,
    showNavigation = true,
    className = "",
}) {
    const slides = useMemo(() => images.filter(Boolean), [images]);
    const count = slides.length;
    const [index, setIndex] = useState(0);

    const wrapRef = useRef(null);
    const timerRef = useRef(null);

    const goTo = (i) =>
        setIndex(loop ? (i + count) % count : Math.max(0, Math.min(count - 1, i)));
    const prev = () => goTo(index - 1);
    const next = () => goTo(index + 1);

    // autoplay with hover pause
    useEffect(() => {
        if (!autoplayDelay || count <= 1) return;
        const start = () => {
            clearInterval(timerRef.current);
            timerRef.current = setInterval(next, autoplayDelay);
        };
        start();
        const el = wrapRef.current;
        const stop = () => clearInterval(timerRef.current);
        el?.addEventListener("mouseenter", stop);
        el?.addEventListener("mouseleave", start);
        return () => {
            stop();
            el?.removeEventListener("mouseenter", stop);
            el?.removeEventListener("mouseleave", start);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoplayDelay, count]);

    // drag/swipe
    useEffect(() => {
        const el = wrapRef.current;
        if (!el) return;
        let dragging = false,
            startX = 0,
            dx = 0;

        const onDown = (e) => {
            dragging = true;
            startX = "touches" in e ? e.touches[0].clientX : e.clientX;
            dx = 0;
            el.style.cursor = "grabbing";
        };
        const onMove = (e) => {
            if (!dragging) return;
            const x = "touches" in e ? e.touches[0].clientX : e.clientX;
            dx = x - startX;
        };
        const onUp = () => {
            if (!dragging) return;
            dragging = false;
            el.style.cursor = "";
            if (dx > 60) prev();
            else if (dx < -60) next();
            dx = 0;
        };

        el.addEventListener("mousedown", onDown);
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        el.addEventListener("touchstart", onDown, { passive: true });
        el.addEventListener("touchmove", onMove, { passive: true });
        el.addEventListener("touchend", onUp);

        return () => {
            el.removeEventListener("mousedown", onDown);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            el.removeEventListener("touchstart", onDown);
            el.removeEventListener("touchmove", onMove);
            el.removeEventListener("touchend", onUp);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index]);

    if (!count) return null;

    // layout math
    const CARD_W = 240;
    const GAP = 16;
    const offset = -(CARD_W + GAP) * index;

    return (
        <div ref={wrapRef} className={`relative ${className}`}>
            <div className="overflow-hidden">
                <div
                    className="flex items-center"
                    style={{
                        gap: `${GAP}px`,
                        transform: `translateX(calc(50% + ${offset}px - ${CARD_W / 2}px))`,
                        transition: "transform 350ms cubic-bezier(.22,.61,.36,1)",
                        willChange: "transform",
                    }}
                >
                    {slides.map((s, i) => {
                        const dist = Math.abs(i - index);
                        const scale = dist === 0 ? 1.06 : dist === 1 ? 0.92 : 0.86; // center bigger
                        const opacity = dist > 2 ? 0.55 : 1;

                        return (
                            <div
                                key={i}
                                className="shrink-0 rounded-[20px] border bg-white overflow-hidden cursor-pointer"
                                style={{
                                    width: CARD_W,
                                    transform: `scale(${scale})`,
                                    transition:
                                        "transform 350ms cubic-bezier(.22,.61,.36,1), opacity 250ms",
                                    opacity,
                                }}
                                onClick={() => goTo(i)}
                            >
                                <div className="relative aspect-[4/5]">
                                    <img
                                        src={s.src}
                                        alt={s.alt || `Slide ${i + 1}`}
                                        className="absolute inset-0 h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                    {/* gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                                    {/* optional caption */}
                                    {s.caption && (
                                        <div className="absolute left-3 bottom-3 text-white drop-shadow-sm">
                                            <div className="text-sm font-semibold">{s.caption}</div>
                                            {s.sub && (
                                                <div className="text-xs text-white/90">{s.sub}</div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* dots */}
            {showPagination && count > 1 && (
                <div className="mt-4 flex justify-center gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            className={`h-2.5 rounded-full transition-all ${i === index
                                    ? "w-6 bg-[color:var(--brand-600,#dc2626)]"
                                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                                }`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            )}

            {/* arrows */}
            {showNavigation && count > 1 && (
                <>
                    <button
                        onClick={prev}
                        className="hidden md:grid absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 place-items-center rounded-full bg-white border shadow hover:bg-[color:var(--brand-600,#dc2626)] hover:text-white"
                        aria-label="Prev"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        onClick={next}
                        className="hidden md:grid absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 place-items-center rounded-full bg-white border shadow hover:bg-[color:var(--brand-600,#dc2626)] hover:text-white"
                        aria-label="Next"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </>
            )}
        </div>
    );
}
