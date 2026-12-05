

export interface Coin {
    id: string;
    name: string;
    symbol: string;
    price?: number;
}


export type CoinResponse = Record<string, Coin>;




