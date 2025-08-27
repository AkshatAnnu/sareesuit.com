import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
    return (
        <article className="card">
            <Link to={`/product/${p.slug}`}>
                <img src={p.imageUrl} alt={p.title} className="h-64 w-full object-cover" />
                <div className="p-4 flex items-center justify-between">
                    <h3 className="font-medium">{p.title}</h3>
                    <span className="font-semibold">₹{(p.price / 100).toFixed(2)}</span>
                </div>
            </Link>
        </article>
    );
}
