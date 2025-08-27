import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { sendOtp, verifyOtp } from "../api/authApi";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const raw = localStorage.getItem("user");
        if (raw) setUser(JSON.parse(raw));
        setLoading(false);
    }, []);

    const requestOtp = async (mobile) => { await sendOtp(mobile); };
    const verify = async (mobile, otp) => {
        const { token, user } = await verifyOtp(mobile, otp);
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);
    };
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const value = useMemo(() => ({ user, loading, requestOtp, verify, logout }), [user, loading]);
    return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => {
    const ctx = useContext(AuthCtx);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};
