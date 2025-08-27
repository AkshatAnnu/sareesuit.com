// src/components/TextScroll.jsx
import React, { useEffect, useRef, useState } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "framer-motion";

// helper: wrap a value to a range (for seamless looping)
const wrap = (min, max, v) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

function TextScroll({ text, default_velocity = 5, className = "" }) {
    const ParallaxText = ({ children, baseVelocity = 100, className = "" }) => {
        const baseX = useMotionValue(0);
        const { scrollY } = useScroll();
        const scrollVelocity = useVelocity(scrollY);
        const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
        const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

        const [repetitions, setRepetitions] = useState(1);
        const containerRef = useRef(null);
        const textRef = useRef(null);

        useEffect(() => {
            const calc = () => {
                if (containerRef.current && textRef.current) {
                    const containerWidth = containerRef.current.offsetWidth;
                    const textWidth = textRef.current.offsetWidth || 1;
                    const reps = Math.ceil(containerWidth / textWidth) + 2;
                    setRepetitions(reps);
                }
            };
            calc();
            window.addEventListener("resize", calc);
            return () => window.removeEventListener("resize", calc);
        }, [children]);

        const x = useTransform(baseX, (v) => `${wrap(-100 / repetitions, 0, v)}%`);

        const directionFactor = useRef(1);
        useAnimationFrame((_, delta) => {
            let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

            const vf = velocityFactor.get();
            directionFactor.current = vf < 0 ? -1 : vf > 0 ? 1 : directionFactor.current;
            moveBy += directionFactor.current * moveBy * vf;

            baseX.set(baseX.get() + moveBy);
        });

        return (
            <div ref={containerRef} className="w-full overflow-hidden whitespace-nowrap">
                <motion.div className={`inline-block ${className}`} style={{ x }}>
                    {Array.from({ length: repetitions }).map((_, i) => (
                        <span key={i} ref={i === 0 ? textRef : null}>
                            {children}{" "}
                        </span>
                    ))}
                </motion.div>
            </div>
        );
    };

    return (
        <section className="relative w-full py-6 bg-gradient-to-r from-[#fdf7f5] to-[#fffaf8]">
            <ParallaxText baseVelocity={default_velocity} className={className}>
                {text}
            </ParallaxText>
            <ParallaxText baseVelocity={-default_velocity} className={className}>
                {text}
            </ParallaxText>
        </section>
    );
}

export { TextScroll };
export default TextScroll;
