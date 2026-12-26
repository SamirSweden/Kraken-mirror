"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Unbounded } from "next/font/google";
import { saveUser } from "../lib/storage";

const display = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["600"] });

type RegisterForm = {
    name: string;
    email: string;
    password: string;
    photo: FileList;
};

const inputClass =
    "w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-white focus:ring-1 focus:ring-white";

function Snow() {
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

function ErrorText({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="mt-1.5 text-sm text-red-400">{message}</p>;
}

export default function RegisterPage() {
    const router = useRouter();
    const [preview, setPreview] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterForm>();

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const onSubmit = async (data: RegisterForm) => {
        const file = data.photo[0];
        if (!file) return;

        const photoBase64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });

        saveUser({
            name: data.name,
            email: data.email,
            photo: photoBase64,
        });

        router.push("/profile");
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black p-5">
            <Snow />

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="relative w-full max-w-md space-y-4 rounded-3xl border border-white/10 bg-black/70 p-8 text-white shadow-[0_0_80px_rgba(255,255,255,0.08)] backdrop-blur-md"
            >
                <header className="pb-3 text-center">
                    <label
                        htmlFor="photo"
                        className="mx-auto mb-5 flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/30 text-4xl shadow-[0_0_30px_rgba(255,255,255,0.2)] transition hover:border-white focus-within:ring-2 focus-within:ring-white"
                    >
                        {preview ? (
                            <img src={preview} alt="Profile preview" className="h-full w-full object-cover" />
                        ) : (
                            <span aria-hidden>🎄</span>
                        )}
                        <input
                            id="photo"
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="sr-only"
                            {...register("photo", {
                                required: "Photo is required",
                                validate: {
                                    size: (files) =>
                                        files[0]?.size <= 2 * 1024 * 1024 ||
                                        "Maximum photo size is 2MB",
                                    type: (files) =>
                                        ["image/jpeg", "image/png", "image/webp"].includes(files[0]?.type) ||
                                        "Only JPG, PNG and WEBP allowed",
                                },
                                onChange: (e) => {
                                    const file = e.target.files?.[0];
                                    setPreview(file ? URL.createObjectURL(file) : "");
                                },
                            })}
                        />
                    </label>
                    <p className="text-sm text-white/50">Tap the circle to add a photo</p>
                    <ErrorText message={errors.photo?.message} />
                    <h1 className={`${display.className} mt-5 text-2xl`}>Create account</h1>
                </header>

                <div>
                    <input
                        {...register("name", {
                            required: "Name is required",
                            minLength: { value: 3, message: "Minimum 3 characters" },
                        })}
                        placeholder="Full name"
                        className={inputClass}
                    />
                    <ErrorText message={errors.name?.message} />
                </div>

                <div>
                    <input
                        type="email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Invalid email address",
                            },
                        })}
                        placeholder="Email"
                        className={inputClass}
                    />
                    <ErrorText message={errors.email?.message} />
                </div>

                <div>
                    <input
                        type="password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: { value: 8, message: "Minimum 8 characters" },
                        })}
                        placeholder="Password"
                        className={inputClass}
                    />
                    <ErrorText message={errors.password?.message} />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-white p-3.5 font-semibold text-black transition hover:shadow-[0_0_35px_rgba(255,255,255,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] disabled:opacity-50"
                >
                    {isSubmitting ? "Registering..." : "Register"}
                </button>
            </form>
        </main>
    );
}