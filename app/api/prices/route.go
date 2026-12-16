package prices



import(
	"os"
	"net/http"
	"encoding/json"
)


type Coin struct{
	Symbol             string `json:"symbol"`
    LastPrice          string `json:"lastPrice"`
    PriceChange        string `json:"priceChange"`
    PriceChangePercent string `json:"priceChangePercent"`
    HighPrice          string `json:"highPrice"`
    LowPrice           string `json:"lowPrice"`
    Volume             string `json:"volume"`
}



func GET(w http.ResponseWriter , r *http.Request){
	w.Header().Set("Content-Type", "application/json")
	apiUrl := os.Getenv("WEEX_API")

	if apiUrl == "" {
		http.Error(w, "WEEX_API is missing", http.StatusInternalServerError)
		return 
	}

	resp , err := http.Get(apiUrl)
	if err != nil {
		http.Error(w, "could not make request", http.StatusBadGateway)
		return 
	}

	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK{
		http.Error(w, "API returned an error", http.StatusBadGateway)
		return
	}


	var coins []Coin

	err = json.NewDecoder(resp.Body).Decode(&coins)
	if err != nil {
		http.Error(w, "JSON decoding failed", http.StatusInternalServerError)
		return
	}

	if len(coins) > 20 {
		coins = coins[:20]
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(coins)
}










