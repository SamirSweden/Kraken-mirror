"use client";

import { useRouter } from "next/navigation";

const SeeBtn = () => {
  const router = useRouter();

  return (
    <>
      <div>
        <button
          className={
            " hover:scale-105 active:scale-95 transition-all capitalize font-mono duration-300 cursor-pointer bg-white text-black border-none text-center rounded-4xl py-3.5 px-6 flex  z-50 items-center fixed left-1/2 bottom-6 -translate-x-1/2"
          }
          onClick={() => router.push("/binance")}
        >
          see coins
        </button>
      </div>
    </>
  );
};

export default SeeBtn;
