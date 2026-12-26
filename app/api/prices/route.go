package route

import (
	"net/http"
	"encoding/json"
)

func GET(w http.ResponseWriter , r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	req , err := http.NewRequest(http.MethodGet, "https://api.gold-api.com/price/XAU", nil)
	if err != nil {
		http.Error(w, "could not make request", http.StatusInternalServerError)
		return
	}

	resp , err := HTTPClient.Do(req)
	if err != nil {
		http.Error(w, "request error",http.StatusBadGateway)
		return
	}

	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		http.Error(w, "api error",http.StatusBadGateway)
		return
	}


	var data map[string]interface{}

	if err := json.NewDecoder(resp.Body).Decode(&data);err != nil {
		http.Error(w, "could not decode",http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(data)
}
