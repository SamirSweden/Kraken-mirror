import {toast} from "react-toastify";


interface Coin {
    id: string;
    name: string;
    symbol: string;
    rank: number;
    quotes: {
        USD: {
            price: number;
            percent_change_24h: number;
        };
    };
}

export default async  function PanelPage() {

    const response = await fetch("http://localhost:5000/api/coins", {
        cache: "no-store",
    })

    if (!response.ok) {
        toast.error("Coins not found");
        return;
    }

    const coins: Coin[] = await response.json()

    return (
        <>
            <main className="min-h-screen bg-[#09090b] text-white p-10">

                <h1 className="text-3xl font-bold mb-8">
                    Crypto Market
                </h1>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">

                        <thead>
                        <tr className="border-b border-gray-700 text-gray-400">
                            <th className="p-4">Rank</th>
                            <th>Name</th>
                            <th>Symbol</th>
                            <th>Price</th>
                            <th>24h Change</th>
                        </tr>
                        </thead>

                        <tbody>
                        {coins.slice(0, 40).map((coin) => (

                            <tr
                                key={coin.id}
                                className="border-b border-gray-800"
                            >
                                <td className="p-4">{coin.rank}</td>

                                <td>{coin.name}</td>

                                <td className="text-gray-400">
                                    {coin.symbol}
                                </td>

                                <td>
                                    ${coin.quotes.USD.price.toFixed(2)}
                                </td>

                                <td className={
                                    coin.quotes.USD.percent_change_24h >= 0
                                        ? "text-green-500"
                                        : "text-red-500"
                                }>
                                    {coin.quotes.USD.percent_change_24h.toFixed(2)}%
                                </td>

                            </tr>

                        ))}
                        </tbody>

                    </table>
                </div>

            </main>
        </>
    );
}
