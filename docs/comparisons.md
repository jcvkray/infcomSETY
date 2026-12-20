# Сравнения

## TCP, UDP и QUIC
| | TCP | UDP | QUIC |
|---|---|---|---|
| Соединение | да | нет | да |
| Надёжность | да | нет | да |
| Шифрование | нет | нет | встроено (TLS 1.3) |
| Задержка | выше | минимальная | низкая (1-RTT / 0-RTT) |
| Типичное применение | веб, почта | DNS, VoIP, игры | HTTP/3 |

## Почтовые протоколы
| | SMTP | POP3 | IMAP |
|---|---|---|---|
| Задача | отправка | скачивание | синхронизация |
| Письма на сервере | — | обычно удаляются | остаются |
| Порты | 25/587/465 | 110/995 | 143/993 |

## VPN: WireGuard и IPsec
| | WireGuard | IPsec |
|---|---|---|
| Сложность | низкая | высокая |
| Транспорт | UDP | IKE (UDP 500/4500) + ESP |
| Шифры | фиксированный набор | согласуются |

## Защита DNS: DoH и DNSSEC
DoH скрывает запросы от наблюдателя, DNSSEC подтверждает подлинность ответа. Они решают разные задачи и дополняют друг друга.

## Сводная таблица всех протоколов
| Протокол | Категория | Уровень | Порт |
|---|---|---|---|
| [Ethernet](fundamentals/ethernet.md) | Основы | Канальный (L2) | — (MAC-адреса) |
| [Wi-Fi (IEEE 802.11)](fundamentals/wifi.md) | Основы | Физический + канальный (L1–L2) | — (радиоканал) |
| [PPPoE](fundamentals/pppoe.md) | Основы | Канальный (L2) | — (EtherType 0x8863/0x8864) |
| [IP (IPv4)](fundamentals/ip.md) | Основы | Сетевой (L3) | — (протокол 4) |
| [IPv6](fundamentals/ipv6.md) | Основы | Сетевой (L3) | — (протокол 41 / EtherType 0x86DD) |
| [ICMP](fundamentals/icmp.md) | Основы | Сетевой (L3) | — (протокол 1) |
| [IGMP и multicast](fundamentals/igmp.md) | Основы | Сетевой (L3) | — (протокол 2) |
| [BGP](fundamentals/bgp.md) | Основы | Прикладной (маршрутизация между AS) | TCP 179 |
| [TCP](fundamentals/tcp.md) | Основы | Транспортный (L4) | — (протокол 6) |
| [UDP](fundamentals/udp.md) | Основы | Транспортный (L4) | — (протокол 17) |
| [QUIC](fundamentals/quic.md) | Основы | Транспортный (поверх UDP) | UDP 443 |
| [HTTP](applications/http.md) | Приложения | Прикладной (L7) | TCP 80 (HTTP/3: UDP 443) |
| [WebSocket](applications/websocket.md) | Приложения | Прикладной (L7) | 80 / 443 (ws / wss) |
| [WebRTC](applications/webrtc.md) | Приложения | Прикладной (L7) | UDP (динамические порты) |
| [SIP](applications/sip.md) | Приложения | Прикладной (L7) | UDP/TCP 5060, TLS 5061 |
| [RTSP](applications/rtsp.md) | Приложения | Прикладной (L7) | TCP 554 |
| [RTMP](applications/rtmp.md) | Приложения | Прикладной (L7) | TCP 1935 |
| [DNS](applications/dns.md) | Приложения | Прикладной (L7) | UDP/TCP 53 |
| [DHCP](applications/dhcp.md) | Приложения | Прикладной (L7) | UDP 67 (сервер) / 68 (клиент) |
| [NTP](applications/ntp.md) | Приложения | Прикладной (L7) | UDP 123 |
| [Captive Portal](applications/portal.md) | Приложения | Прикладной (L7) | HTTP/HTTPS (80/443) |
| [SMTP](applications/smtp.md) | Приложения | Прикладной (L7) | TCP 25 (между серверами), 587 (отправка клиентом), 465 (TLS) |
| [POP3](applications/pop3.md) | Приложения | Прикладной (L7) | TCP 110 / 995 (TLS) |
| [IMAP](applications/imap.md) | Приложения | Прикладной (L7) | TCP 143 / 993 (TLS) |
| [FTP](applications/ftp.md) | Приложения | Прикладной (L7) | TCP 21 (управление), 20 / пассивные порты (данные) |
| [SMB](applications/smb.md) | Приложения | Прикладной (L7) | TCP 445 |
| [HTTP Proxy](applications/proxy.md) | Приложения | Прикладной (L7) | часто TCP 3128 / 8080 |
| [SOCKS5](applications/socks.md) | Приложения | Прикладной (L5–L7) | TCP 1080 |
| [Reverse Proxy](applications/reverse.md) | Приложения | Прикладной (L7) | TCP 80 / 443 |
| [Modbus](applications/modbus.md) | Приложения | Прикладной (L7) | TCP 502 |
| [TLS/SSL](security/tls.md) | Безопасность | Между транспортным и прикладным (L5–L6) | — (работает поверх TCP, например 443) |
| [HTTPS](security/https.md) | Безопасность | Прикладной (L7) | TCP 443 |
| [DNS over HTTPS (DoH)](security/doh.md) | Безопасность | Прикладной (L7) | TCP 443 |
| [DNSSEC](security/dnssec.md) | Безопасность | Прикладной (L7) | UDP/TCP 53 |
| [WPA3](security/wpa3.md) | Безопасность | Канальный (L2) | — (IEEE 802.11) |
| [RADIUS и 802.1X](security/radius.md) | Безопасность | Прикладной (L7) | UDP 1812 (auth), 1813 (accounting) |
| [SSH](security/ssh.md) | Безопасность | Прикладной (L7) | TCP 22 |
| [WireGuard](security/wireguard.md) | Безопасность | Сетевой / туннель (L3) | UDP 51820 (по умолчанию) |
| [IPsec](security/ipsec.md) | Безопасность | Сетевой (L3) | UDP 500 / 4500 (IKE), протоколы ESP (50) и AH (51) |
