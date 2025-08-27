import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../api/orderApi";

export default function Checkout() {
    const { items, subtotal, clear } = useCart();
    const [status, setStatus] = useState(null);

    const submit = async (e) => {
        e.preventDefault();
        setStatus("Processing…");
        try {
            await createOrder({
                items: items.map(({ product, qty }) => ({ productId: product.id, qty })),
                totalAmount: subtotal,
                shippingAddress: { name: "Demo", line1: "Street", city: "City", postalCode: "000000", country: "IN" },
            });
            setStatus("Order placed!");
            clear();
        } catch {
            setStatus("Payment failed");
        }
    };

    if (!items.length) return <div className="container py-8">No items in cart.</div>;

    return (
        <div className="container py-8 max-w-2xl">
            <h1 className="text-2xl font-bold mb-4">Checkout</h1>
            <form onSubmit={submit} className="grid gap-4">
                <input className="border rounded px-3 py-2" placeholder="Full name" required />
                <input className="border rounded px-3 py-2" placeholder="Email" type="email" required />
                <input className="border rounded px-3 py-2" placeholder="Address" required />
                <button className="btn" type="submit">Pay now</button>
                {status && <p className="text-sm text-gray-600">{status}</p>}
            </form>
        </div>
    );
}
