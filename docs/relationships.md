# Карта взаимосвязей

Стрелка направлена от базового протокола к тому, который использует его возможности. Например, TCP работает поверх IP, поэтому на схеме IP связан с TCP.

```mermaid
graph TD
    subgraph fundamentals["Основы"]
        ethernet["Ethernet"]
        wifi["Wi-Fi (IEEE 802.11)"]
        pppoe["PPPoE"]
        ip["IP (IPv4)"]
        ipv6["IPv6"]
        icmp["ICMP"]
        igmp["IGMP и multicast"]
        bgp["BGP"]
        tcp["TCP"]
        udp["UDP"]
        quic["QUIC"]
    end
    subgraph applications["Приложения"]
        http["HTTP"]
        websocket["WebSocket"]
        webrtc["WebRTC"]
        sip["SIP"]
        rtsp["RTSP"]
        rtmp["RTMP"]
        dns["DNS"]
        dhcp["DHCP"]
        ntp["NTP"]
        portal["Captive Portal"]
        smtp["SMTP"]
        pop3["POP3"]
        imap["IMAP"]
        ftp["FTP"]
        smb["SMB"]
        proxy["HTTP Proxy"]
        socks["SOCKS5"]
        reverse["Reverse Proxy"]
        modbus["Modbus"]
    end
    subgraph security["Безопасность"]
        tls["TLS/SSL"]
        https["HTTPS"]
        doh["DNS over HTTPS (DoH)"]
        dnssec["DNSSEC"]
        wpa3["WPA3"]
        radius["RADIUS и 802.1X"]
        ssh["SSH"]
        wireguard["WireGuard"]
        ipsec["IPsec"]
    end
    wifi --> ethernet
    pppoe --> ethernet
    pppoe --> radius
    ip --> ethernet
    ipv6 --> ethernet
    ipv6 --> icmp
    icmp --> ip
    igmp --> ip
    bgp --> tcp
    bgp --> ip
    tcp --> ip
    udp --> ip
    quic --> udp
    quic --> tls
    http --> tcp
    http --> dns
    websocket --> http
    websocket --> tcp
    webrtc --> udp
    sip --> udp
    sip --> tcp
    rtsp --> tcp
    rtmp --> tcp
    dns --> udp
    dns --> tcp
    dhcp --> udp
    dhcp --> ethernet
    ntp --> udp
    portal --> dhcp
    portal --> http
    portal --> dns
    portal --> radius
    smtp --> tcp
    smtp --> dns
    pop3 --> tcp
    imap --> tcp
    ftp --> tcp
    smb --> tcp
    proxy --> http
    proxy --> tcp
    socks --> tcp
    socks --> udp
    reverse --> http
    reverse --> tls
    modbus --> tcp
    tls --> tcp
    https --> http
    https --> tls
    doh --> dns
    doh --> https
    dnssec --> dns
    wpa3 --> wifi
    wpa3 --> radius
    radius --> udp
    ssh --> tcp
    wireguard --> udp
    wireguard --> ip
    ipsec --> ip
    ipsec --> udp
```

## Таблица зависимостей
| Протокол | Опирается на | На него опираются |
|---|---|---|
| [Ethernet](fundamentals/ethernet.md) | — | Wi-Fi (IEEE 802.11), PPPoE, IP (IPv4), IPv6, DHCP |
| [Wi-Fi (IEEE 802.11)](fundamentals/wifi.md) | Ethernet | WPA3 |
| [PPPoE](fundamentals/pppoe.md) | Ethernet, RADIUS и 802.1X | — |
| [IP (IPv4)](fundamentals/ip.md) | Ethernet | ICMP, IGMP и multicast, BGP, TCP, UDP, WireGuard, IPsec |
| [IPv6](fundamentals/ipv6.md) | Ethernet, ICMP | — |
| [ICMP](fundamentals/icmp.md) | IP (IPv4) | IPv6 |
| [IGMP и multicast](fundamentals/igmp.md) | IP (IPv4) | — |
| [BGP](fundamentals/bgp.md) | TCP, IP (IPv4) | — |
| [TCP](fundamentals/tcp.md) | IP (IPv4) | BGP, HTTP, WebSocket, SIP, RTSP, RTMP, DNS, SMTP, POP3, IMAP, FTP, SMB, HTTP Proxy, SOCKS5, Modbus, TLS/SSL, SSH |
| [UDP](fundamentals/udp.md) | IP (IPv4) | QUIC, WebRTC, SIP, DNS, DHCP, NTP, SOCKS5, RADIUS и 802.1X, WireGuard, IPsec |
| [QUIC](fundamentals/quic.md) | UDP, TLS/SSL | — |
| [HTTP](applications/http.md) | TCP, DNS | WebSocket, Captive Portal, HTTP Proxy, Reverse Proxy, HTTPS |
| [WebSocket](applications/websocket.md) | HTTP, TCP | — |
| [WebRTC](applications/webrtc.md) | UDP | — |
| [SIP](applications/sip.md) | UDP, TCP | — |
| [RTSP](applications/rtsp.md) | TCP | — |
| [RTMP](applications/rtmp.md) | TCP | — |
| [DNS](applications/dns.md) | UDP, TCP | HTTP, Captive Portal, SMTP, DNS over HTTPS (DoH), DNSSEC |
| [DHCP](applications/dhcp.md) | UDP, Ethernet | Captive Portal |
| [NTP](applications/ntp.md) | UDP | — |
| [Captive Portal](applications/portal.md) | DHCP, HTTP, DNS, RADIUS и 802.1X | — |
| [SMTP](applications/smtp.md) | TCP, DNS | — |
| [POP3](applications/pop3.md) | TCP | — |
| [IMAP](applications/imap.md) | TCP | — |
| [FTP](applications/ftp.md) | TCP | — |
| [SMB](applications/smb.md) | TCP | — |
| [HTTP Proxy](applications/proxy.md) | HTTP, TCP | — |
| [SOCKS5](applications/socks.md) | TCP, UDP | — |
| [Reverse Proxy](applications/reverse.md) | HTTP, TLS/SSL | — |
| [Modbus](applications/modbus.md) | TCP | — |
| [TLS/SSL](security/tls.md) | TCP | QUIC, Reverse Proxy, HTTPS |
| [HTTPS](security/https.md) | HTTP, TLS/SSL | DNS over HTTPS (DoH) |
| [DNS over HTTPS (DoH)](security/doh.md) | DNS, HTTPS | — |
| [DNSSEC](security/dnssec.md) | DNS | — |
| [WPA3](security/wpa3.md) | Wi-Fi (IEEE 802.11), RADIUS и 802.1X | — |
| [RADIUS и 802.1X](security/radius.md) | UDP | PPPoE, Captive Portal, WPA3 |
| [SSH](security/ssh.md) | TCP | — |
| [WireGuard](security/wireguard.md) | UDP, IP (IPv4) | — |
| [IPsec](security/ipsec.md) | IP (IPv4), UDP | — |

## Главные «узлы»
- **IP, TCP, UDP** — фундамент: почти всё стоит на них.
- **TLS** — общий слой защиты для HTTPS, QUIC и других протоколов.
- **DNS** — нужен практически любому сценарию, где есть имя хоста.
