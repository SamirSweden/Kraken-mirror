import { toast } from "react-toastify";
import GoldChart from "../components/UI/GoldChart";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface GoldData {
  name: string;
  price: number;
  symbol: string;
  updatedAt: string;
}

async function getGold(): Promise<GoldData> {
  const response = await fetch("/api/prices", {
    cache: "no-store",
  });

  if (!response.ok) {
    toast.error("Fetch failed");
    throw new Error("Failed to fetch gold");
  }

  return response.json();
}

export default async function Home() {
  const gold = await getGold();

  const chartData = [
    { price: gold.price - 12 },
    { price: gold.price - 9 },
    { price: gold.price - 14 },
    { price: gold.price - 7 },
    { price: gold.price - 5 },
    { price: gold.price - 2 },
    { price: gold.price },
  ];

  return (
    <main className="min-h-screen bg-black text-white p-4 sm:p-6 md:p-10">
      <div className="flex items-center gap-4.5" >
        <Link href={'/explore'} className=" bg-zinc-900 hover:bg-black py-2.5 px-3 rounded-3xl">
            <ChevronLeft size={35} className="text-white cursor-pointer" />
        </Link>
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold cursor-default">Gold Market</h1>
        </div>
      </div>

      <div className="cursor-default mt-6 md:mt-8 rounded-xl bg-zinc-900 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="bg-black/60 rounded-4xl px-4 py-2.5 ">
          <h2 className="text-zinc-400 text-sm sm:text-base shadow-[inset_4px_4px_60px_0_hsla(0,0%,100%,.15)]  py-1.5 w-32.5  rounded-2xl px-5">XAU / USD</h2>

          <p className="text-4xl sm:text-5xl font-mono mt-2 sm:mt-4 ">
            ${gold.price}
          </p>

          <p className="text-zinc-500 mt-2 sm:mt-3 text-sm sm:text-base">
            {gold.name}
          </p>
        </div>

        <div className="w-full md:w-[400px]">
          <GoldChart data={chartData} />
        </div>
      </div>
    </main>
  );
}