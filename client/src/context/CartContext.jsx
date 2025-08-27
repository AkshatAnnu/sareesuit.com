import { createContext, useContext, useEffect, useReducer } from "react";

const CartCtx = createContext(null);
const initial = { items: [] }; // items: [{ product, qty }]

function reducer(state, action) {
    switch (action.type) {
        case "ADD": {
            const { product, qty = 1 } = action.payload;
            const i = state.items.findIndex((x) => x.product.id === product.id);
            if (i >= 0) {
                const items = [...state.items];
                items[i] = { ...items[i], qty: items[i].qty + qty };
                return { items };
            }
            return { items: [...state.items, { product, qty }] };
        }
        case "SET":
            return { items: state.items.map((x) => x.product.id === action.payload.id ? { ...x, qty: action.payload.qty } : x) };
        case "REMOVE":
            return { items: state.items.filter((x) => x.product.id !== action.payload.id) };
        case "CLEAR":
            return initial;
        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initial, () => {
        try { return JSON.parse(localStorage.getItem("cart")) || initial; } catch { return initial; }
    });

    useEffect(() => { localStorage.setItem("cart", JSON.stringify(state)); }, [state]);

    const count = state.items.reduce((n, i) => n + i.qty, 0);
    const subtotal = state.items.reduce((n, i) => n + i.qty * i.product.price, 0);

    const api = {
        items: state.items,
        count,
        subtotal,
        add: (product, qty = 1) => dispatch({ type: "ADD", payload: { product, qty } }),
        set: (id, qty) => dispatch({ type: "SET", payload: { id, qty } }),
        remove: (id) => dispatch({ type: "REMOVE", payload: { id } }),
        clear: () => dispatch({ type: "CLEAR" }),
    };

    return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export const useCart = () => {
    const ctx = useContext(CartCtx);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
};
