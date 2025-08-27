export default function Testimonials() {
    const data = [
        { name: "Aisha", text: "Loved the fabric and finish. Fast delivery!" },
        { name: "Meera", text: "Perfect for weddings — got so many compliments." },
        { name: "Riya", text: "Quality is top-notch. Will buy again." },
    ];
    return (
        <section className="container py-10">
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {data.map((t, i) => (
                    <div key={i} className="card p-5">
                        <div className="font-semibold">{t.name}</div>
                        <p className="text-slate-600 mt-2">{t.text}</p>
                        <div className="mt-3 text-yellow-500">★★★★★</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
