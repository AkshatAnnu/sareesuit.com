import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Moon, User, ShoppingBag, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import gsap from "gsap";

/* ---------- Nav underline (GSAP) ---------- */
function NavItem({ to, children, end }) {
    const wrapRef = useRef(null);
    const lineRef = useRef(null);

    const onEnter = () => {
        gsap.killTweensOf([lineRef.current, wrapRef.current]);
        gsap.set(lineRef.current, { transformOrigin: "left" });
        gsap.to(lineRef.current, { scaleX: 1, duration: 0.25, ease: "power2.out" });
        gsap.to(wrapRef.current, { color: "#7f1d1d", duration: 0.2, ease: "power2.out" });
    };
    const onLeave = () => {
        gsap.killTweensOf([lineRef.current, wrapRef.current]);
        gsap.set(lineRef.current, { transformOrigin: "right" });
        gsap.to(lineRef.current, { scaleX: 0, duration: 0.25, ease: "power2.in" });
        gsap.to(wrapRef.current, { color: "#0f172a", duration: 0.2, ease: "power2.in" });
    };

    return (
        <NavLink
            to={to}
            end={end}
            ref={wrapRef}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            className={({ isActive }) =>
                `relative inline-flex items-center text-[15px] font-medium transition-colors ${isActive ? "text-slate-900" : "text-slate-800/90"
                }`
            }
        >
            {children}
            <span
                ref={lineRef}
                className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-full bg-rose-600"
                style={{ transform: "scaleX(0)" }}
            />
        </NavLink>
    );
}

/* ---------- Action pill ---------- */
function ActionBtn({ as: Comp = "button", to, onClick, children, className = "" }) {
    const base =
        "group relative inline-flex items-center gap-2 rounded-xl px-3 py-2 " +
        "text-slate-800/90 transition-colors border border-transparent " +
        "hover:bg-[color:var(--brand-500)] hover:text-white active:bg-[color:var(--brand-700)]";
    return (
        <Comp to={to} onClick={onClick} className={`${base} ${className}`}>
            {children}
        </Comp>
    );
}

/* ---------- Hamburger (only visual morph) ---------- */
function Hamburger({ open, onToggle }) {
    const topRef = useRef(null);
    const midRef = useRef(null);
    const botRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { duration: 0.2, ease: "power2.out" } });
        if (open) {
            tl.to(midRef.current, { scaleX: 0 }, 0)
                .to(topRef.current, { y: 6, rotate: 45 }, 0)
                .to(botRef.current, { y: -6, rotate: -45 }, 0);
        } else {
            tl.to(topRef.current, { y: 0, rotate: 0 }, 0)
                .to(botRef.current, { y: 0, rotate: 0 }, 0)
                .to(midRef.current, { scaleX: 1 }, 0.05);
        }
    }, [open]);

    return (
        <button
            aria-label="Toggle menu"
            onClick={onToggle}
            className="md:hidden h-10 w-10 grid place-items-center rounded-lg border border-slate-200 bg-white"
        >
            <div className="relative h-4 w-6">
                <span ref={topRef} className="absolute left-0 top-0 h-[2px] w-full bg-slate-800 rounded-full" />
                <span ref={midRef} className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-full bg-slate-800 rounded-full" />
                <span ref={botRef} className="absolute left-0 bottom-0 h-[2px] w-full bg-slate-800 rounded-full" />
            </div>
        </button>
    );
}

/* ---------- Main Header ---------- */
export default function Header() {
    const { count } = useCart();
    const [q, setQ] = useState("");
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    // Refs for mobile menu
    const backdropRef = useRef(null);
    const panelRef = useRef(null);

    // Lock body scroll when open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
    }, [open]);

    // Animate menu on open/close (single source of truth)
    useEffect(() => {
        const backdrop = backdropRef.current;
        const panel = panelRef.current;
        const links = panel?.querySelectorAll(".mm-link");

        if (open) {
            gsap.set(backdrop, { display: "block", pointerEvents: "auto" });
            gsap.set(panel, { y: "-10%", opacity: 0 });
            gsap
                .timeline()
                .to(backdrop, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0)
                .to(panel, { y: "0%", opacity: 1, duration: 0.28, ease: "power3.out" }, 0.05)
                .fromTo(
                    links,
                    { y: 10, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.22, ease: "power2.out", stagger: 0.05 },
                    0.12
                );
        } else {
            gsap
                .timeline({
                    onComplete: () => gsap.set(backdrop, { display: "none", pointerEvents: "none" }),
                })
                .to(panel, { y: "-4%", opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
                .to(backdrop, { opacity: 0, duration: 0.18, ease: "power2.in" }, 0.04);
        }
    }, [open]);

    function onSearch(e) {
        e.preventDefault();
        if (!q.trim()) return;
        navigate(`/products?search=${encodeURIComponent(q.trim())}`);
        setQ("");
        if (open) setOpen(false);
    }

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
            <div className="container mx-auto px-4">
                {/* Top Row */}
                <div className="h-16 flex items-center justify-between gap-6">
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 grid place-items-center text-white font-semibold">
                                Ss
                            </div>
                            <div className="leading-tight">
                                <div className="text-xl font-extrabold tracking-tight">
                                    SareeSuit<span className="hidden sm:inline">.com</span>
                                </div>
                                <div className="text-[12px] text-slate-500 -mt-0.5">
                                    Online Fashion Store
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        <NavItem to="/products?category=Sarees">Sarees</NavItem>
                        <NavItem to="/products?category=Suits">Suits</NavItem>
                        <NavItem to="/collections">Collections</NavItem>
                        <NavItem to="/about">About</NavItem>
                    </nav>

                    {/* Search (desktop) */}
                    <form onSubmit={onSearch} className="hidden md:flex flex-1 max-w-2xl mx-8">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Search sarees, suits..."
                                className="w-full rounded-full bg-slate-100/70 border border-slate-200 pl-9 pr-4 py-2 outline-none focus:ring-2 focus:ring-rose-200"
                            />
                        </div>
                    </form>

                    {/* Actions */}
                    <div className="flex items-center gap-5">
                        <ActionBtn as={Link} to="/wishlist" className="hidden sm:inline-flex" aria-label="Wishlist">
                            <Heart className="h-5 w-5 transition-colors group-hover:text-white" />
                            <span className="hidden lg:inline">Wishlist</span>
                        </ActionBtn>

                        <ActionBtn
                            as="button"
                            onClick={() => alert("Theme toggle placeholder")}
                            className="hidden sm:inline-flex"
                            aria-label="Toggle theme"
                        >
                            <Moon className="h-5 w-5 transition-colors group-hover:text-white" />
                        </ActionBtn>

                        <ActionBtn as={Link} to="/account" className="hidden sm:inline-flex">
                            <User className="h-5 w-5 transition-colors group-hover:text-white" />
                            <span className="hidden lg:inline">Account</span>
                        </ActionBtn>

                        <ActionBtn as={Link} to="/cart" className="inline-flex">
                            <span className="relative inline-flex items-center gap-2">
                                <ShoppingBag className="h-5 w-5 transition-colors group-hover:text-white" />
                                <span className="hidden lg:inline">Cart</span>
                                <CartBadge />
                            </span>
                        </ActionBtn>

                        {/* Hamburger */}
                        <Hamburger open={open} onToggle={() => setOpen((v) => !v)} />
                    </div>
                </div>

                {/* Mobile search */}
                <div className="md:hidden pb-3">
                    <form onSubmit={onSearch}>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Search sarees, suits..."
                                className="w-full rounded-full bg-slate-100/70 border border-slate-200 pl-9 pr-4 py-2 outline-none focus:ring-2 focus:ring-rose-200"
                            />
                        </div>
                    </form>
                </div>
            </div>

            {/* Backdrop + Fullscreen Mobile Menu */}
            <div
                ref={backdropRef}
                className="fixed inset-0 z-40 opacity-0 hidden bg-black/40"
                onClick={() => setOpen(false)}
            />
            <div ref={panelRef} className="fixed inset-x-0 top-0 z-50 opacity-0 md:hidden">
                <div className="bg-white rounded-b-2xl shadow-lg p-5 pb-6">
                    <nav className="grid gap-3 pt-1 text-lg">
                        <NavLink className="mm-link" onClick={() => setOpen(false)} to="/products?category=Sarees">Sarees</NavLink>
                        <NavLink className="mm-link" onClick={() => setOpen(false)} to="/products?category=Suits">Suits</NavLink>
                        <NavLink className="mm-link" onClick={() => setOpen(false)} to="/collections">Collections</NavLink>
                        <NavLink className="mm-link" onClick={() => setOpen(false)} to="/about">About</NavLink>
                        <div className="h-px bg-slate-200 my-2" />
                        <Link className="mm-link" onClick={() => setOpen(false)} to="/wishlist">Wishlist</Link>
                        <Link className="mm-link" onClick={() => setOpen(false)} to="/account">Account</Link>
                        <Link className="mm-link" onClick={() => setOpen(false)} to="/cart">Cart</Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}

function CartBadge() {
    const { count } = useCart();
    if (!count) return null;
    return (
        <span className="absolute -top-2 -right-3 h-5 min-w-[20px] px-1 rounded-full bg-rose-600 text-white text-[11px] grid place-items-center">
            {count}
        </span>
    );
}
