"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser, User } from "../lib/storage";
import Snow from "../components/Snow";

const navItem =
    "flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:justify-start";

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const currentUser = getUser();

        if (!currentUser) {
            router.replace("/register");
            return;
        }

        setUser(currentUser);
    }, [router]);

    const logout = () => {
        localStorage.removeItem("registered_user");
        router.push("/register");
    };

    if (!user) {
        return <p className="min-h-screen bg-black p-10 text-zinc-400">Loading...</p>;
    }

    return (
        <div className="relative min-h-screen bg-black text-zinc-50 md:flex">
            <Snow />

            <aside className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-zinc-800 bg-black/80 p-3 backdrop-blur md:h-screen md:w-60 md:shrink-0 md:flex-col md:items-stretch md:justify-start md:border-b-0 md:border-r md:p-4">
                <p className="hidden px-3 py-2 text-lg font-semibold md:block">🎄 Elite.lv</p>

                <nav className="flex gap-2 md:flex-col">
                    <span aria-current="page" className={`${navItem} bg-zinc-800`}>
                        Profile
                    </span>
                    <button
                        onClick={() => router.push("/words")}
                        className={`${navItem} text-zinc-400 hover:bg-zinc-900 hover:text-white`}
                    >
                        English
                    </button>
                </nav>

                <button
                    onClick={logout}
                    className={`${navItem} border border-zinc-800 hover:bg-zinc-900 md:mt-auto`}
                >
                    Logout
                </button>
            </aside>

            <main className="relative flex flex-1 items-center justify-center p-4 py-10 md:p-10">
                <section className="w-full max-w-md rounded-xl border border-zinc-800 bg-black/70 shadow-sm backdrop-blur-md">
                    <div className="flex flex-col items-center p-6 text-center sm:p-8">
                        <img
                            src={user.photo}
                            alt="Avatar"
                            className="h-28 w-28 rounded-full border border-zinc-700 object-cover sm:h-32 sm:w-32"
                        />
                        <h1 className="mt-5 max-w-full break-words text-2xl font-semibold tracking-tight sm:text-3xl">
                            Welcome, {user.name}!
                        </h1>
                        <p className="mt-1 max-w-full break-all text-sm text-zinc-400">{user.email}</p>
                    </div>

                    <div className="border-t border-zinc-800 p-6">
                        <button
                            onClick={() => router.push("/words")}
                            className="h-10 w-full rounded-md bg-white text-sm font-medium text-black transition hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                        >
                            English
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}