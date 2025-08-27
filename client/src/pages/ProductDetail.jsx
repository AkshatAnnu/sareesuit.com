import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductBySlug } from "../api/productApi";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
    const { slug } = useParams();
    const [p, setP] = useState(null);
    const { add } = useCart();

    useEffect(() => { fetchProductBySlug(slug).then(setP).catch(console.error); }, [slug]);
    if (!p) return <div className="container py-8">Loading…</div>;

    return (
        <div className="container grid md:grid-cols-2 gap-8 py-8">
            <img src={p.imageUrl} alt={p.title} className="w-full rounded-xl" />
            <div>
                <h1 className="text-3xl font-bold">{p.title}</h1>
                <div className="text-xl font-semibold my-4">₹{(p.price / 100).toFixed(2)}</div>
                <button className="btn" onClick={() => add(p, 1)}>Add to cart</button>
                <p className="text-gray-700 mt-6 whitespace-pre-line">{p.description}</p>
            </div>
        </div>
    );
}
