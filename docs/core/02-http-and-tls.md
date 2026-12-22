# 02. TCP, UDP, HTTP, HTTPS and TLS

*Level 0 · Module A: Internet · 1 hour*

HTTP is the language a browser and a server speak. TCP carries it reliably. TLS makes it private, and that is the "S" in HTTPS.

**Needs:** [01](01-how-the-web-works.md). **Not covered:** TCP tuning, certificate authority internals, HTTP/3 packet details.

## Key ideas

- **TCP** sets up a connection (the "three-way handshake"), numbers the data, and resends what is lost. Web pages, email and databases use it.
- **UDP** just sends. No handshake, no resend. Faster, used for DNS lookups, video calls and games. HTTP/3 runs on QUIC, which sits on UDP.
- **HTTP** is request and response, in plain text. A request has a **method**, a **path**, **headers** and sometimes a **body**.
- **Status codes:** 2xx worked, 3xx go elsewhere, 4xx your mistake (`404` not found, `401` not signed in, `429` too many requests), 5xx the server's mistake (`500`, `502`).
- **Stateless:** the server forgets you after each response. Cookies and tokens carry who you are.
- **HTTPS = HTTP inside TLS.** The server shows a **certificate** signed by a trusted authority (for example Let's Encrypt). TLS then encrypts traffic and detects tampering.

```text
GET /index.html HTTP/1.1          HTTP/1.1 200 OK
Host: example.com                 Content-Type: text/html
Accept: text/html                 Content-Length: 1256
                                  (blank line, then the HTML)
```

| | TCP | UDP |
|---|---|---|
| Connection | Handshake first | None |
| Delivery | Ordered, resent if lost | Best effort |
| Typical use | HTTP, SQL, SSH | DNS, video calls, QUIC |

HTTP versions: 1.1 (1997), 2 (2015), 3 (2022). TLS 1.3 is from 2018.

## Try it

1. Run `curl -v https://example.com`. Find the lines starting `>` (your request), `<` (the reply) and `*` (TLS details).
2. In DevTools Network, click one request. Find its method, status and two headers. Click the padlock in the address bar and read the certificate issuer and expiry date.
3. Run `curl -i https://example.com/no-such-page`. What status do you get? Now `curl -i http://example.com`. Is it redirected to HTTPS?

## Practice here

`curl` and `dig` need a real terminal: see [Terminal and tools](04-terminal-and-tools.md). Here you use the browser's own requests.

<div class="lab" data-kind="http" data-src="data/http-02.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [API Design](https://roadmap.sh/api-design). Nodes to look for: *HTTP*, *HTTP methods*, *HTTP status codes*.

## Further reading

- MDN: [An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview), [HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages), [Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods), [Status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- MDN: [Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security)
- [Cloudflare: What is TLS?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/)
- Dates: [RFC 9114 (HTTP/3)](https://www.rfc-editor.org/rfc/rfc9114), [RFC 8446 (TLS 1.3)](https://www.rfc-editor.org/rfc/rfc8446)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** TCP vs UDP in one table. Walk through the raw request above. Explain why HTTPS needs a certificate.
- **Lab (40):** Try it 1 to 3. Each student reports one status code they saw and what it meant.
