registry.addMapping("/**")
        .allowedOrigins("*")
        .allowCredentials(true);
// IllegalArgumentException: When allowCredentials is true, allowedOrigins cannot contain
// the special value "*" since that cannot be set on the "Access-Control-Allow-Origin" response header.
// (Browsers reject "*" together with credentials anyway.)

// Option 1: list the origins
.allowedOrigins("https://app.shop.com")

// Option 2: patterns, the matching origin is echoed back
.allowedOriginPatterns("https://*.shop.com")

// NEVER echo any Origin with credentials (a "reflect everything" filter):
// any website could then make authenticated calls with the user's cookies and read the answers.
