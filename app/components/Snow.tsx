"use client";

import { useEffect, useRef } from "react";

export default function Snow() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame = 0;

        const flakes = Array.from({ length: 180 }, () => {
            const depth = Math.random();
            return {
                x: Math.random(),
                y: Math.random(),
                r: 0.6 + depth * 2.6,
                speed: 0.0004 + depth * 0.0012,
                alpha: 0.25 + depth * 0.65,
                phase: Math.random() * Math.PI * 2,
            };
        });

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            if (still) draw(0);
        };

        const draw = (time: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const f of flakes) {
                if (!still) {
                    f.y = (f.y + f.speed) % 1;
                }
                const sway = Math.sin(time / 1500 + f.phase) * 18;

                ctx.beginPath();
                ctx.arc(f.x * canvas.width + sway, f.y * canvas.height, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
                ctx.fill();
            }

            if (!still) frame = requestAnimationFrame(draw);
        };

        resize();
        if (!still) frame = requestAnimationFrame(draw);
        window.addEventListener("resize", resize);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0" />;
}