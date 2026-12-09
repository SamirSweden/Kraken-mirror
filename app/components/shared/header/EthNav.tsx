
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function EthNav() {
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    async function fetchPrice() {
      const response = await fetch("/api/eth", {
        cache: "no-store",
      });

      if (!response.ok) return;

      const data = await response.json();

      setPrice(data.price);
    }

    fetchPrice();

    const interval = setInterval(fetchPrice, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-transparent p-5">
        <div className="max-w-6xl mx-auto ">
            <div className="flex justify-between items-center">
                <Link href={'/'} className="capitalize text-3xl text-white font-bold">Elite</Link>
                <ul>
                    <li className="bg-[#171717] py-3 px-4 rounded-4xl">
                         ETH:
                        <span className="text-green-500">
                            {price !== null ? `${price.toLocaleString()}` : "fetching..."}
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    </header>
  );
}
