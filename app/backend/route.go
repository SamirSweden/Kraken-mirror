package backend

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"
)


type RegisterRequest struct{
	Email string `json:"email"`
}


type User struct {
	Name  string `json:"name"`
	Email string `json:"email"`
}



func register(w http.ResponseWriter , r *http.Request){
	w.Header().Set("Content-Type", "application/json")

	if r.Method != http.MethodPost{
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var input RegisterRequest

	err := json.NewDecoder(r.Body).Decode(&input)
	if err != nil {
		http.Error(w, "invalid json", http.StatusBadGateway)
		return
	}


	email := strings.ToLower(strings.TrimSpace(input.Email))
	parts := strings.Split(email , "@")

	if len(parts) != 2 || 
	parts[0] == "" ||
	parts[1] == "" || 
	!strings.Contains(parts[1],"."){
		http.Error(w, "", http.StatusBadRequest)
	}


	name := parts[0]

	

	user := User{
		Name: name,
		Email: email,
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(&user)
}


func main() {
	http.HandleFunc("/api/register", register)
	log.Fatal(http.ListenAndServe(":8080", nil))
}
