// Page at https://app.shop.com calls https://api.shop.com (different origin: host differs)
// fetch("https://api.shop.com/orders", { method: "PUT",
//        headers: { "Content-Type": "application/json", "Authorization": "Bearer ..." } })

// 1. Not a "simple" request (PUT, JSON, Authorization) -> the browser first sends a preflight:
OPTIONS /orders
Origin: https://app.shop.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type

// 2. The server must answer:
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.shop.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: authorization, content-type
Access-Control-Max-Age: 3600            // cache the preflight for an hour

// 3. Only then the real PUT is sent; its response also needs Access-Control-Allow-Origin.
//    Missing or wrong headers -> the browser hides the response from JavaScript:
//    "blocked by CORS policy" in the console. The server DID receive and run a simple request!

// Postman and curl do not send preflights and do not enforce CORS: that is why they "work".
