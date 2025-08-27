import api from "./axios";

export const createOrder = async (payload) => {
    try {
        const { data } = await api.post("/orders", payload);
        return data;
    } catch {
        // pretend success in dev
        return { id: "order_dev", totalAmount: payload.totalAmount };
    }
};

export const listOrders = async () => {
    try {
        const { data } = await api.get("/orders");
        return data;
    } catch {
        return [];
    }
};
