package route


import (
	"net/http"
	"net"
	"time"
)


var HTTPClient = &http.Client{
	Timeout: 10 * time.Second,

	Transport: &http.Transport{
		MaxIdleConns: 100,
		MaxConnsPerHost: 10,
		IdleConnTimeout: 90 * time.Second,

		DialContext: (&net.Dialer{
			Timeout: 5 * time.Second,
		}).DialContext,
	}, 
}

