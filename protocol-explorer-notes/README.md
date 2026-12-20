# Protocol Explorer Notes

Структурированная база знаний по сетевым протоколам (на основе материалов [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/)).

## Структура репозитория
```
docs/
├── index.md            главная
├── introduction.md     OSI, TCP/IP, инкапсуляция
├── fundamentals/       11 протоколов: Ethernet, IP, TCP, UDP, QUIC...
├── applications/       19 протоколов: HTTP, DNS, SMTP, DHCP...
├── security/           9 протоколов: TLS, HTTPS, WPA3, SSH...
├── relationships.md    карта связей (диаграмма Mermaid)
├── scenarios.md        сквозные сценарии
├── comparisons.md      сравнительные таблицы
├── quiz.md             самопроверка
├── glossary.md         глоссарий
└── sources.md          источники
```
Каждая заметка протокола содержит: назначение, принцип работы, зависимости («Зависит от» / «Используется в»), примечание и раздел личных наблюдений.

## Просмотр
Откройте `docs/index.md` прямо на GitHub (диаграммы Mermaid отображаются автоматически) или опубликуйте сайт через GitHub Pages (см. `mkdocs.yml` и `.github/workflows/pages.yml`).
