import { useRef } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Star, BadgeCheck } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import heroImg from "../assets/heroimage.jpg";

export default function Hero() {
    const root = useRef(null);
    const imgRef = useRef(null);
    const chipsRef = useRef([]);
    chipsRef.current = [];

    useGSAP(() => {
        gsap.from(".hero-title", { y: 24, opacity: 0, duration: 0.6, ease: "power3.out" });
        gsap.from(".hero-copy", { y: 16, opacity: 0, duration: 0.5, delay: 0.1, ease: "power3.out" });
        gsap.from(".hero-cta", { y: 10, opacity: 0, duration: 0.45, delay: 0.2, stagger: 0.08, ease: "power3.out" });
        gsap.from(imgRef.current, { scale: 0.96, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.15 });
        gsap.from(chipsRef.current, { y: 12, opacity: 0, duration: 0.5, stagger: 0.08, delay: 0.25, ease: "power3.out" });

        // parallax
        const el = root.current;
        const onMove = (e) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = (e.clientX - cx) / (r.width / 2);
            const dy = (e.clientY - cy) / (r.height / 2);
            gsap.to(imgRef.current, { rotateY: dx * 6, rotateX: -dy * 6, x: dx * 10, y: dy * 6, transformPerspective: 800, duration: 0.4 });
            gsap.to(chipsRef.current[0], { x: dx * -14, y: dy * -10, duration: 0.4 });
            gsap.to(chipsRef.current[1], { x: dx * 16, y: dy * 10, duration: 0.4 });
            gsap.to(chipsRef.current[2], { x: dx * 10, y: dy * -8, duration: 0.4 });
        };
        el.addEventListener("mousemove", onMove);
        return () => el.removeEventListener("mousemove", onMove);
    }, { scope: root });

    const addChipRef = (el) => { if (el && !chipsRef.current.includes(el)) chipsRef.current.push(el); };

    return (
        // Full screen (minus header height 4rem). If you want absolute full viewport, swap for `h-screen`.
        <section ref={root} className="relative min-h-[calc(100vh-4rem)] flex items-center">
            {/* soft background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0" style={{ background: "var(--bg-cream)" }} />
                <div className="absolute left-1/2 top-10 -translate-x-1/2 h-72 w-72 rounded-full blur-3xl opacity-30 bg-rose-200" />
            </div>

            <div className="container">
                <div className="grid md:grid-cols-2 gap-8 items-center rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur p-6 md:p-10 shadow-sm">

                    {/* left: copy */}
                    <div>
                        {/* optional promo pill */}
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-rose-500 to-rose-600 rounded-full px-3 py-1 shadow-sm">
                            Festive Season Sale <span className="opacity-80">•</span> Up to 40% Off
                        </div>

                        <h1 className="hero-title mt-4 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                            <span style={{ color: "var(--ink)" }}>Elegance </span>
                            <span className="text-rose-700">Redefined</span>
                        </h1>

                        <p className="hero-copy mt-4 text-slate-600">
                            Discover our exquisite collection of traditional sarees and contemporary suits, crafted for the modern woman who values timeless beauty.
                        </p>

                        <ul className="mt-6 grid grid-cols-2 gap-y-2 text-sm text-slate-700">
                            <li className="list-disc list-inside">Premium Fabrics</li>
                            <li className="list-disc list-inside">Handcrafted Designs</li>
                            <li className="list-disc list-inside">Perfect Fit</li>
                            <li className="list-disc list-inside">Fast Delivery</li>
                        </ul>

                        <div className="mt-6 flex gap-3">
                            <Link
                                to="/products"
                                className="hero-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-white"
                                style={{ background: "var(--brand-700)" }}
                                onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -2, duration: 0.15 })}
                                onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.15 })}
                            >
                                <ShoppingBag className="h-4 w-4" />
                                Explore Collection
                            </Link>
                            <Link
                                to="/products?sale=true"
                                className="hero-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 border"
                                style={{ color: "var(--brand-700)", borderColor: "var(--brand-700)", background: "#fff" }}
                                onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -2, duration: 0.15 })}
                                onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.15 })}
                            >
                                Shop Sale Items
                            </Link>
                        </div>

                        {/* KPIs */}
                        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                            {[
                                ["500+", "Happy Customers"],
                                ["50+", "Unique Designs"],
                                ["5+", "Years Experience"],
                            ].map(([k, v]) => (
                                <div key={v}>
                                    <div className="text-2xl font-extrabold text-rose-700">{k}</div>
                                    <div className="text-xs text-slate-600">{v}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* right: image + floating chips */}
                    <div className="relative">
                        <div
                            ref={imgRef}
                            className="rounded-xl overflow-hidden shadow-md border border-slate-200"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <img
                                src={heroImg}
                                alt="Hero"
                                className="w-full h-[48vh] md:h-[56vh] lg:h-[60vh] object-cover"
                            />
                        </div>

                        {/* chip: material */}
                        <div
                            ref={addChipRef}
                            className="absolute -top-4 -left-3 bg-white/90 backdrop-blur border border-slate-200 rounded-full px-5 py-1 shadow-sm text-xs font-medium"
                        >
                            Handwoven Silk
                        </div>

                        {/* reviews badge (bottom-left) */}
                        <div
                            ref={addChipRef}
                            className="absolute -bottom-6 left-4 bg-white rounded-2xl px-3 py-2 shadow-md flex items-center gap-3 border border-slate-100"
                        >
                            <div className="flex -space-x-2">
                                <div className="h-6 w-6 rounded-full bg-rose-700" />
                                <div className="h-6 w-6 rounded-full bg-rose-200" />
                                <div className="h-6 w-6 rounded-full bg-rose-100" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-700">120+ Reviews</span>
                                <span className="text-yellow-500 text-xs">★★★★★</span>
                            </div>
                        </div>

                        {/* price tag (top-right) like your ref */}
                        <div
                            ref={addChipRef}
                            className="absolute -top-6 right-4 bg-white rounded-2xl px-3 py-2 shadow-md border border-slate-100"
                        >
                            <div className="text-rose-700 font-extrabold text-lg">₹2,999</div>
                            <div className="text-[11px] text-slate-500 line-through">₹4,999</div>
                            <div className="text-[11px] text-emerald-600 font-semibold">40% OFF</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
