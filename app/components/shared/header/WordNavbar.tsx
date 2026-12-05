"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

// const navItems = [
//     { title: "English for Haylin", path: "/words" },
//     { title: "posts", path: "/posts" },
// ];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const handleNavigate = (path: string) => {
        router.push(path);
        setIsOpen(false);
    };

    return (
        <header className="bg-transparent! w-full z-50 px-4 shadow-md max-[500px]:mt-3">
            <div className="max-w-7xl px-4 mx-auto w-full h-full">
                <div
                    className="
                        flex items-center justify-between
                        px-6 py-4
                        rounded-full
                        backdrop-blur-xl
                        max-[500px]:bg-black
                        shadow-[0_8px_32px_rgba(0,0,0,0.37)]
                        max-[500px]:border border-gray-600
                    "
                >
                    <Link
                        href="/words"
                        className="
                            text-2xl
                            tracking-wide
                            text-white
                            font-medium
                        "
                    >
                        Twitter.lv
                    </Link>

                    <nav className="hidden md:flex items-center gap-2 py-2 shadow-[inset_4px_4px_20px_0_hsla(0,0%,100%,.15)] rounded-4xl">
                        {/* {navItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                        isActive
                                            ? "text-white bg-white/10 backdrop-blur-xs"
                                            : "text-white/70 hover:text-white hover:bg-white/5"
                                    }`}
                                >
                                    {item.title}
                                </Link>
                            );
                        })} */}
                    </nav>

                    <div className="flex items-center gap-3">
                        {/* Кнопки для десктопа (скрываются на экранах меньше md) */}
                        <button
                            onClick={() => router.push("/posts")}
                            className="hidden md:block bg-white text-black font-mono py-3 px-7 rounded-4xl cursor-pointer hover:opacity-90 transition-opacity"
                        >
                            Posts
                        </button>
                        <button
                            onClick={() => router.push("/words")}
                            className="hidden md:block bg-violet-500 text-white font-mono py-3 px-7 rounded-4xl cursor-pointer hover:bg-violet-600 transition-colors"
                        >
                            English for Haylin
                        </button>

                        {/* Бургер-кнопка для мобильных устройств */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle Menu"
                            className="
                                md:hidden
                                flex items-center justify-center
                                w-11 h-11
                                rounded-xl
                                bg-[#111]
                                text-white
                                backdrop-blur-md
                                outline-none
                                border-none
                                cursor-pointer
                            "
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Выпадающее мобильное меню */}
                <div
                    className={`
                        md:hidden
                        overflow-hidden
                        transition-all
                        duration-500
                        ${
                            isOpen
                                ? "max-h-[500px] opacity-100 bg-transparent backdrop-blur-3xl mt-3"
                                : "max-h-0 opacity-0"
                        }
                    `}
                >
                    <div
                        className="
                            flex flex-col gap-2
                            p-4
                            rounded-2xl
                            border border-white/10
                            bg-white/5
                            backdrop-blur-xl
                            shadow-2xl
                        "
                    >
                        {/* {navItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`
                                        px-4 py-3
                                        rounded-xl
                                        font-medium
                                        transition-all
                                        duration-300
                                        ${
                                            isActive
                                                ? "bg-white/15 text-white"
                                                : "text-gray-400 hover:bg-white/10 hover:text-white"
                                        }
                                    `}
                                >
                                    {item.title}
                                </Link>
                            );
                        })} */}

                        {/* Мобильные версии кнопок */}
                        <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                           <button onClick={() => handleNavigate("/posts")} 
                                className="w-full
                                    bg-white
                                    text-black capitalize
                                    font-mono
                                    py-3 px-4
                                    rounded-2xl
                                    cursor-pointer
                                    font-medium"
                            >
                                posts
                           </button>
                            <button
                                onClick={() => handleNavigate("/words")}
                                className="
                                    w-full
                                    bg-violet-500
                                    text-white
                                    font-mono
                                    py-3 px-4
                                    rounded-2xl
                                    cursor-pointer
                                    font-medium
                                "
                            >
                                English for Haylin
                            </button>
                        </div>

                        <span className="text-gray-400 text-center text-sm mt-2">
                            kraken &mdash; ryan
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;