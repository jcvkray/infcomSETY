# UDP

**Категория:** [Основы](index.md) · **Уровень:** Транспортный (L4) · **Порт / идентификатор:** — (протокол 17)

## Назначение
Быстрая доставка датаграмм без соединения и без гарантий.

## Как это работает
1. Заголовок всего 8 байт: порты, длина, контрольная сумма
2. Нет рукопожатия, повторных передач и порядка
3. Низкие задержки
4. Надёжность при необходимости добавляется выше (QUIC)

## Зависит от
- [IP (IPv4)](../fundamentals/ip.md)

## Используется в
- [QUIC](../fundamentals/quic.md)
- [WebRTC](../applications/webrtc.md)
- [SIP](../applications/sip.md)
- [DNS](../applications/dns.md)
- [DHCP](../applications/dhcp.md)
- [NTP](../applications/ntp.md)
- [SOCKS5](../applications/socks.md)
- [RADIUS и 802.1X](../security/radius.md)
- [WireGuard](../security/wireguard.md)
- [IPsec](../security/ipsec.md)

## Заметка
Подходит для DNS, VoIP, видео, игр.

## Мои наблюдения
> _Допишите: что показалось важным или неожиданным в интерактивном уроке на Protocol Explorer._
