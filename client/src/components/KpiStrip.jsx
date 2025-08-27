export default function KpiStrip() {
    const items = [
        { k: "500+", v: "Products" },
        { k: "4.9", v: "Avg. Rating" },
        { k: "1000+", v: "Happy Customers" },
    ];
    return (
        <section className="bg-white/70 border-t border-b">
            <div className="container py-6 grid grid-cols-3 text-center">
                {items.map((i) => (
                    <div key={i.v}>
                        <div className="text-2xl font-extrabold text-[color:var(--brand)]">{i.k}</div>
                        <div className="text-sm text-slate-600">{i.v}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
