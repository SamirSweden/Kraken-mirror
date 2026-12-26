import WordList from "@/app/words/WordList";
import { words } from "@/data/words";
import Snow from "../components/Snow";
import Sidebar from "../components/UI/Sidebar";

export const metadata = {
    title: "Для Хайлин💕",
};

export default function WordsPage() {
    return (
        <div className="relative min-h-screen bg-black text-zinc-50 md:flex">
            <Snow />
            <Sidebar />

            <main className="relative mx-auto w-full min-w-0 max-w-2xl px-4 pb-24 pt-10 text-center sm:px-6 md:pt-20">
                <h1 className="text-[clamp(2.5rem,10vw,5rem)] font-semibold leading-none tracking-tighter">
                    For Haylin 💕
                </h1>

                <div aria-hidden className="mt-5 flex justify-center gap-3 text-xl mx-auto  w-fit items-center  rounded-full border border-white/5 bg-white/5 px-6 py-3  shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md">
                    <span>❄️</span>
                    <span>🎄</span>
                    <span>🎁</span>
                    <span>🎄</span>
                    <span>❄️</span>
                </div>

                <p className="mb-10 mt-5 text-[17px] text-zinc-400">Сьем ням-нямку</p>

                <div className="rounded-xl border border-zinc-800 bg-black/70 p-4 backdrop-blur-md sm:p-6">
                    <WordList words={words} />
                </div>

                <p className="mt-16 text-xs text-zinc-600">Made with love ❄️</p>
            </main>
        </div>
    );
}