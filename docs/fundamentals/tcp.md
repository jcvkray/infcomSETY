# TCP

**Категория:** [Основы](index.md) · **Уровень:** Транспортный (L4) · **Порт / идентификатор:** — (протокол 6)

## Назначение
Надёжная упорядоченная доставка потока байтов.

## Как это работает
1. Трёхстороннее рукопожатие: SYN → SYN-ACK → ACK
2. Номера последовательности и подтверждения, повторная передача потерянного
3. Управление потоком (окно приёма) и перегрузкой
4. Закрытие соединения: FIN/ACK

## Зависит от
- [IP (IPv4)](../fundamentals/ip.md)

## Используется в
- [BGP](../fundamentals/bgp.md)
- [HTTP](../applications/http.md)
- [WebSocket](../applications/websocket.md)
- [SIP](../applications/sip.md)
- [RTSP](../applications/rtsp.md)
- [RTMP](../applications/rtmp.md)
- [DNS](../applications/dns.md)
- [SMTP](../applications/smtp.md)
- [POP3](../applications/pop3.md)
- [IMAP](../applications/imap.md)
- [FTP](../applications/ftp.md)
- [SMB](../applications/smb.md)
- [HTTP Proxy](../applications/proxy.md)
- [SOCKS5](../applications/socks.md)
- [Modbus](../applications/modbus.md)
- [TLS/SSL](../security/tls.md)
- [SSH](../security/ssh.md)

## Заметка
Основа HTTP/1.1–2, SMTP, SSH и многих других.

## Мои наблюдения
> _Допишите: что показалось важным или неожиданным в интерактивном уроке на Protocol Explorer._
