# 01. How the web works

*Level 0 · Module A: Internet · 1 hour*

You type a URL and a page appears in under a second. This page names every step in between.

**Needs:** nothing. **Not covered:** routing, Wi-Fi radio, IPv6 in depth.

## Key ideas

- **Network:** computers linked by cable, Wi-Fi or mobile radio. The **internet** is a network of networks. Your ISP connects you to it.
- **IP address:** a number that names a machine on a network, like `203.0.113.7` (IPv4, 32 bits, about 4.3 billion addresses). IPv6 is longer (128 bits) because IPv4 ran short.
- **DNS:** the phone book. It turns `example.com` into an IP address. Your browser, your OS and your ISP resolver all cache answers.
- **Client and server:** the client (your browser) asks, the server (a program waiting on a **port**) answers. Web servers listen on port 80 (HTTP) and 443 (HTTPS).
- **URL:** `https://example.com:443/path?x=1#top` is scheme, host, port, path, query and fragment.

## What happens when you type a URL

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as DNS resolver
  participant S as Web server
  B->>R: 1. What is the IP of example.com?
  R-->>B: 2. 203.0.113.7
  B->>S: 3. Open a TCP connection (port 443)
  B->>S: 4. TLS handshake (page 02)
  B->>S: 5. GET / (HTTP request)
  S-->>B: 6. 200 OK + HTML
  B->>S: 7. More requests: CSS, JS, images, API calls
  Note over B: 8. Parse HTML, build the page, run JS
```

## Try it

1. Run `nslookup example.com` (or `dig example.com`). Write down the IP address.
2. Open DevTools (F12), go to **Network**, reload any site. Click the first request and read **Timing**: DNS lookup, connecting, waiting.
3. Search "what is my IP". Compare with `ifconfig` (macOS/Linux) or `ipconfig` (Windows). Why do they differ? (Hint: NAT.)

!!! abstract "Where this leads"
    **roadmap.sh:** [Backend](https://roadmap.sh/backend). Nodes to look for: *How does the internet work*, *DNS and how it works*, *Browsers and how they work*.

## Further reading

- [MDN: How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- MDN: [What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL), [What is a domain name?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name), [What is a web server?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server)
- [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) and the comic [How DNS works](https://howdns.works/)
- [School of SRE: Linux networking](https://linkedin.github.io/school-of-sre/level101/linux_networking/intro/)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** draw the sequence above on the board with a student's real URL. Say who talks to whom at each step.
- **Lab (40):** Try it 1 to 3 in pairs. Each pair redraws the eight steps from memory and compares.
