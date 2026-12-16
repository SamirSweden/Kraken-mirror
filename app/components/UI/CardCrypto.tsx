
export interface Coin {
  symbol: string;
  lastPrice: string;
  priceChange: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
}

async function getPrices(): Promise<Coin[]> {
    const resp = await fetch("/api/prices", {
        cache: 'no-store'
    })

    if (!resp.ok)
        throw new Error("failed to fetch coins");

    return resp.json()
}

export async function CardCrypto() {
    const coins = await getPrices();


    return <>
         <main className="min-h-screen bg-black px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">

        <div className="mb-12">
          <p className="text-sm text-zinc-500">
            CRYPTO MARKET
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Market Overview
          </h1>

          <p className="mt-3 text-zinc-500">
            Real-time cryptocurrency market data
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {coins.map((coin) => {
            const positive =
              Number(coin.priceChangePercent) >= 0;

            return (
              <div
                key={coin.symbol}
                className="rounded-2xl border border-white/10 bg-[#111111] p-6 transition hover:border-white/30 hover:bg-[#161616]"
              >
                <div className="flex items-center justify-between">

                  <h2 className="text-lg font-bold">
                    {coin.symbol}
                  </h2>

                  <span className="rounded-lg bg-white/5 px-3 py-1 text-xs text-zinc-400">
                    24H
                  </span>

                </div>

                <div className="mt-6">

                  <p className="text-sm text-zinc-500">
                    Last Price
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    ${Number(coin.lastPrice).toLocaleString(
                      "en-US",
                      { maximumFractionDigits: 8 }
                    )}
                  </p>

                </div>

                <div className="mt-5">

                  <p className="text-sm text-zinc-500">
                    Price Change
                  </p>

                  <p className={`mt-2 font-semibold ${
                    positive
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}>
                    {positive ? "+" : ""}
                    {coin.priceChangePercent}%
                  </p>

                </div>

                <div className="mt-5 border-t border-white/10 pt-4">

                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">
                      24H High
                    </span>

                    <span>
                      ${Number(coin.highPrice).toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-zinc-500">
                      24H Low
                    </span>

                    <span>
                      ${Number(coin.lowPrice).toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-zinc-500">
                      Volume
                    </span>

                    <span>
                      {Number(coin.volume).toLocaleString()}
                    </span>
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </main>
    </>
}
