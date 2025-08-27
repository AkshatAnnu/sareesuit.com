import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Account() {
    const { requestOtp, verify, user, logout } = useAuth();
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [stage, setStage] = useState("enter");
    const [msg, setMsg] = useState(null);

    const onSend = async (e) => { e.preventDefault(); await requestOtp(mobile); setMsg("OTP sent"); setStage("otp"); };
    const onVerify = async (e) => { e.preventDefault(); await verify(mobile, otp); setMsg("Logged in"); };

    if (user) return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold">Hi, {user.mobile}</h1>
            <button className="btn mt-4" onClick={logout}>Logout</button>
        </div>
    );

    return (
        <div className="container py-8 max-w-md">
            <h1 className="text-2xl font-bold mb-4">Sign in</h1>
            {stage === "enter" ? (
                <form onSubmit={onSend} className="space-y-3">
                    <input className="w-full border rounded px-3 py-2" placeholder="Mobile (e.g. +91xxxxxxxxxx)"
                        value={mobile} onChange={(e) => setMobile(e.target.value)} required />
                    <button className="btn w-full" type="submit">Send OTP</button>
                </form>
            ) : (
                <form onSubmit={onVerify} className="space-y-3">
                    <input className="w-full border rounded px-3 py-2" placeholder="OTP"
                        value={otp} onChange={(e) => setOtp(e.target.value)} required />
                    <button className="btn w-full" type="submit">Verify</button>
                </form>
            )}
            {msg && <p className="mt-3 text-sm text-gray-600">{msg}</p>}
        </div>
    );
}
