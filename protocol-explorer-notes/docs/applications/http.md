# HTTP

**Категория:** [Приложения](index.md) · **Уровень:** Прикладной (L7) · **Порт / идентификатор:** TCP 80 (HTTP/3: UDP 443)

## Назначение
Протокол запросов и ответов для веба.

## Как это работает
1. Запрос: метод (GET, POST…), путь, заголовки, тело
2. Ответ: код статуса (200, 301, 404, 500…), заголовки, тело
3. HTTP/1.1 — текстовый, HTTP/2 — бинарный мультиплексированный, HTTP/3 — поверх QUIC
4. Без шифрования данные видны по пути

## Зависит от
- [TCP](../fundamentals/tcp.md)
- [DNS](../applications/dns.md)

## Используется в
- [WebSocket](../applications/websocket.md)
- [Captive Portal](../applications/portal.md)
- [HTTP Proxy](../applications/proxy.md)
- [Reverse Proxy](../applications/reverse.md)
- [HTTPS](../security/https.md)

## Заметка
Защищённая версия — HTTPS.

## Мои наблюдения
> _Допишите: что показалось важным или неожиданным в интерактивном уроке на Protocol Explorer._
