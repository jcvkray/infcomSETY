# DNS

**Категория:** [Приложения](index.md) · **Уровень:** Прикладной (L7) · **Порт / идентификатор:** UDP/TCP 53

## Назначение
Система доменных имён: превращает имя в IP-адрес.

## Как это работает
1. Клиент спрашивает рекурсивный резолвер
2. Резолвер обходит иерархию: корень → TLD → авторитетный сервер
3. Записи: A, AAAA, CNAME, MX, NS, TXT
4. Ответы кешируются согласно TTL

## Зависит от
- [UDP](../fundamentals/udp.md)
- [TCP](../fundamentals/tcp.md)

## Используется в
- [HTTP](../applications/http.md)
- [Captive Portal](../applications/portal.md)
- [SMTP](../applications/smtp.md)
- [DNS over HTTPS (DoH)](../security/doh.md)
- [DNSSEC](../security/dnssec.md)

## Заметка
Классический DNS не шифруется (см. DoH и DNSSEC).

## Мои наблюдения
> _Допишите: что показалось важным или неожиданным в интерактивном уроке на Protocol Explorer._
