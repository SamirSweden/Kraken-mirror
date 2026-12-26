"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const item =
    "flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:justify-start";

const links = [
    { href: "/profile", label: "Profile" },
    { href: "/words", label: "English" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const logout = () => {
        localStorage.removeItem("registered_user");
        router.push("/register");
    };

    return (
        <aside className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-zinc-800 bg-black/80 p-3 backdrop-blur md:h-screen md:w-60 md:shrink-0 md:flex-col md:items-stretch md:justify-start md:border-b-0 md:border-r md:p-4">
            <p className="hidden px-3 py-2 text-lg font-semibold md:block">🎄 Elite.lv</p>

            <nav className="flex gap-2 md:flex-col">
                {links.map(({ href, label }) => (
                    <Link
                        key={href}
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        className={`${item} ${
                            pathname === href
                                ? "bg-zinc-800 text-white"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                        }`}
                    >
                        {label}
                    </Link>
                ))}
            </nav>

            <button
                onClick={logout}
                className={`${item} border border-zinc-800 hover:bg-zinc-900 md:mt-auto`}
            >
                Logout
            </button>
        </aside>
    );
}