import Hero from "../components/Hero";
import CuratedCarousel from "../components/CuratedCarousel";
import CategoryCard from "../components/CategoryCard";
import Testimonials from "../components/Testimonials";
import KpiStrip from "../components/KpiStrip";

// main images
import silk from "../assets/saree.jpg";
import suit from "../assets/Suit.jpg";
import lehnga from "../assets/Lehnga.jpg";

// optional hover images (use different shots for nicer effect)
// if you don't have these yet, you can reuse the same files.
import silkAlt from "../assets/saree2.jpg";
import suitAlt from "../assets/Suit_alt.jpg";
import lehngaAlt from "../assets/Lehnga_alt.jpg";

export default function Home() {
    return (
        <>
            <Hero />

            <div className="bg-gradient-to-b from-[#fdf7f5] to-[#fffaf8]">
                <section className="container py-10 text-center">
                    <h2 className="section-title text-brown-900">Shop by Category</h2>
                    <p className="text-slate-600 mb-8">
                        Find the perfect traditional wear for every occasion and celebration
                    </p>

                    <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                        <CategoryCard
                            to="/products?category=Sarees"
                            title="Silk Sarees"
                            img={silk}
                            hoverImg={silkAlt || silk}
                        />
                        <CategoryCard
                            to="/products?category=Suits"
                            title="Cotton Suits"
                            img={suit}
                            hoverImg={suitAlt || suit}
                        />
                        <CategoryCard
                            to="/products"
                            title="Designer Lehengas"
                            img={lehnga}
                            hoverImg={lehngaAlt || lehnga}
                        />

                        {/* extra 3 cards (as in your code) */}
                        <CategoryCard
                            to="/products?category=Sarees"
                            title="Silk Sarees"
                            img={silk}
                            hoverImg={silkAlt || silk}
                        />
                        <CategoryCard
                            to="/products?category=Suits"
                            title="Cotton Suits"
                            img={suit}
                            hoverImg={suitAlt || suit}
                        />
                        <CategoryCard
                            to="/products"
                            title="Designer Lehengas"
                            img={lehnga}
                            hoverImg={lehngaAlt || lehnga}
                        />
                    </div>

                    <button className="mt-8 inline-flex items-center px-6 py-2 rounded-full bg-white shadow hover:shadow-md transition border">
                        View All Collections →
                    </button>
                </section>

                <CuratedCarousel />
                <KpiStrip />
                <Testimonials />
            </div>
        </>
    );
}
