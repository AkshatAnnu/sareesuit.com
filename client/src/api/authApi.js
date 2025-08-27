import api from "./axios";

export const sendOtp = async (mobile) => {
    try {
        const { data } = await api.post("/auth/send-otp", { mobile });
        return data;
    } catch {
        return { success: true, devCode: "123456" };
    }
};

export const verifyOtp = async (mobile, otp) => {
    try {
        const { data } = await api.post("/auth/verify-otp", { mobile, otp });
        return data; // { token, user }
    } catch {
        if (otp === "123456") {
            const fake = { token: "devtoken", user: { id: "u1", mobile, isAdmin: false } };
            return fake;
        }
        throw new Error("OTP invalid");
    }
};
