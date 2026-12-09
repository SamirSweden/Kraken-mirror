package eth 



import (
	"net/http"
	"time"
	"encoding/json"
)



type CoinGeckoResponse struct {
	Ethereum struct{
		USD float64 `json:"usd"`
	} `json:"ethereum"`
}


func GET(w http.ResponseWriter , r *http.Request){
	client := &http.Client{
		Timeout: 10 * time.Second,
	}


	url := "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd"

	response , err := client.Get(url)
	if err != nil {
		http.Error(w, "failed to fetch", http.StatusBadGateway)
		return
	}

	defer response.Body.Close()

	if response.StatusCode != http.StatusOK {
		http.Error(w, "API error" , http.StatusBadGateway)
		return
	}



	var data CoinGeckoResponse
	if err := json.NewDecoder(response.Body).Decode(&data); err != nil {
		http.Error(w, "failed to decode", http.StatusInternalServerError)
		return
	}

	result := map[string]interface{}{
		"symbol":"ETH",
		"price": data.Ethereum.USD,
	}
	
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}





