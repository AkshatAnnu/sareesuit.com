import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const { items, subtotal, set, remove } = useCart();

    if (!items.length) return (
        <div className="container py-8">
            <p>Your cart is empty.</p>
            <Link to="/products" className="btn mt-4">Continue shopping</Link>
        </div>
    );

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
            <div className="space-y-4">
                {items.map(({ product, qty }) => (
                    <div key={product.id} className="card p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <img src={product.imageUrl} alt="" className="h-16 w-16 object-cover rounded" />
                            <div>
                                <div className="font-medium">{product.title}</div>
                                <div>₹{(product.price / 100).toFixed(2)}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min="1"
                                value={qty}
                                onChange={(e) => set(product.id, Math.max(1, Number(e.target.value) || 1))}
                                className="w-20 border rounded px-2 py-1"
                            />
                            <button className="text-red-600" onClick={() => remove(product.id)}>Remove</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex items-center justify-between mt-6">
                <div className="text-xl font-semibold">Subtotal: ₹{(subtotal / 100).toFixed(2)}</div>
                <Link to="/checkout" className="btn">Checkout</Link>
            </div>
        </div>
    );
}
