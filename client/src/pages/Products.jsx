import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard";

export default function Products() {
    const { search } = useLocation();
    const params = new URLSearchParams(search);
    const category = params.get("category") || undefined;
    const [items, setItems] = useState([]);

    useEffect(() => { fetchProducts({ category }).then(setItems).catch(console.error); }, [category]);

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6">{category || "All Products"}</h1>
            <section className="grid-auto">
                {items.map((p) => <ProductCard key={p.id} p={p} />)}
            </section>
        </div>
    );
}
