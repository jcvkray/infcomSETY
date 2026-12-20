# Практические сценарии

## 1. Открыть веб-страницу
1. [DNS](applications/dns.md): имя сайта → IP-адрес
2. [TCP](fundamentals/tcp.md) (или [QUIC](fundamentals/quic.md)): установка соединения
3. [TLS](security/tls.md): проверка сертификата, обмен ключами
4. [HTTP](applications/http.md): запрос и ответ внутри защищённого канала

```mermaid
sequenceDiagram
    Клиент->>DNS: Какой IP у example.com?
    DNS-->>Клиент: 93.184.216.34
    Клиент->>Сервер: TCP SYN / SYN-ACK / ACK
    Клиент->>Сервер: TLS ClientHello
    Сервер-->>Клиент: ServerHello + сертификат
    Клиент->>Сервер: HTTP GET /
    Сервер-->>Клиент: 200 OK
```

## 2. Подключить устройство к сети
[Wi-Fi](fundamentals/wifi.md) → [WPA3](security/wpa3.md) (ключи) → [DHCP](applications/dhcp.md) (IP, шлюз, DNS) → при необходимости [Captive Portal](applications/portal.md).

## 3. Доставить письмо
[DNS](applications/dns.md) (MX-запись) → [SMTP](applications/smtp.md) (отправка между серверами) → получатель читает через [IMAP](applications/imap.md) или [POP3](applications/pop3.md).

## 4. Проверить маршрут
[IP](fundamentals/ip.md) + [ICMP](fundamentals/icmp.md): ping (Echo) и traceroute (растущий TTL, ответы Time Exceeded).

## 5. Защищённое удалённое подключение
[SSH](security/ssh.md) для администрирования; [WireGuard](security/wireguard.md) или [IPsec](security/ipsec.md) для VPN.
