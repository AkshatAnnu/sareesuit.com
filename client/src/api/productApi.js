import api from "./axios";

const MOCK = [
    {
        id: "p1",
        title: "Silk Saree — Coral Red",
        slug: "silk-saree-coral-red",
        price: 299900,
        currency: "INR",
        category: "Sarees",
        imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b62716f?q=80&w=1200&auto=format",
        description: "Handwoven silk saree with zari border.",
        isFeatured: true,
    },
    {
        id: "p2",
        title: "Cotton Suit — Indigo",
        slug: "cotton-suit-indigo",
        price: 149900,
        currency: "INR",
        category: "Suits",
        imageUrl: "https://images.unsplash.com/photo-1542060747-1b1b1f5c2c5a?q=80&w=1200&auto=format",
        description: "Breathable cotton suit set.",
        isFeatured: true,
    },
];

const toArray = (data, params) => {
    // If server returns {items:[...]} or just [...], normalize to array.
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;

    // Fallback to MOCK (still respect filters)
    const { category, featured } = params || {};
    return MOCK.filter(
        (p) =>
            (!category || p.category === category) &&
            (featured === undefined || p.isFeatured === Boolean(featured))
    );
};

export const fetchProducts = async (params = {}) => {
    try {
        const { data } = await api.get("/products", { params });
        return toArray(data, params);
    } catch (e) {
        return toArray(null, params);
    }
};

export const fetchProductBySlug = async (slug) => {
    try {
        const { data } = await api.get(`/products/${slug}`);
        // normalize single product
        if (data && data.id) return data;
        if (data && data.product) return data.product;
        return null;
    } catch {
        return MOCK.find((p) => p.slug === slug) || null;
    }
};
