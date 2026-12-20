# RADIUS и 802.1X

**Категория:** [Безопасность](index.md) · **Уровень:** Прикладной (L7) · **Порт / идентификатор:** UDP 1812 (auth), 1813 (accounting)

## Назначение
AAA: аутентификация, авторизация, учёт.

## Как это работает
1. Устройство (supplicant) → коммутатор или точка доступа (authenticator) → RADIUS-сервер
2. EAP-методы: EAP-TLS, PEAP, EAP-TTLS
3. Сервер отвечает Access-Accept или Access-Reject
4. Используется для Wi-Fi Enterprise, VPN, провайдеров

## Зависит от
- [UDP](../fundamentals/udp.md)

## Используется в
- [PPPoE](../fundamentals/pppoe.md)
- [Captive Portal](../applications/portal.md)
- [WPA3](../security/wpa3.md)

## Заметка
Единая база пользователей для разных точек входа.

## Мои наблюдения
> _Допишите: что показалось важным или неожиданным в интерактивном уроке на Protocol Explorer._
