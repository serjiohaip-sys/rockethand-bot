# Развёртывание

## 1. Создать бота и группу поддержки (10 минут)

1. В Telegram откройте **@BotFather** → `/newbot` → задайте имя (например, «RocketHand Поддержка») и адрес (например, `rockethand_support_bot`). Скопируйте **токен**.
2. Там же: `/setdescription` и `/setabouttext` — короткое описание бота на русском и казахском; `/setuserpic` — логотип.
3. Создайте **группу** для сотрудников поддержки (или возьмите существующую), добавьте в неё бота и сделайте его **администратором** (право «отправлять сообщения»; в группах с темами — «управлять темами» не нужно).
4. Запустите бота (см. ниже) и отправьте в группе `/id` — бот ответит ID группы (вида `-1001234567890`). Впишите его в `SUPPORT_CHAT_ID` и перезапустите бота.
5. Если в группе включены темы (форум) и обращения должны падать в отдельную тему — ID темы в `SUPPORT_TOPIC_ID`.

> Чтобы бот видел ответы сотрудников, достаточно того, что сотрудник отвечает **reply** на сообщение бота. Если хотите, чтобы бот видел и другие сообщения (например, команды без слэша) — в @BotFather `/setprivacy` → Disable. Для работы бота это не обязательно.

## 2. Настройки

Все настройки — переменные окружения или файл `.env` (образец — `.env.example`).

| Переменная | Обязательно | Описание |
|---|---|---|
| `BOT_TOKEN` | да | токен от @BotFather |
| `SUPPORT_CHAT_ID` | да | ID группы поддержки |
| `SUPPORT_TOPIC_ID` | | ID темы в группе-форуме |
| `ADMIN_IDS` | | Telegram ID сотрудников, которые могут закрывать обращения вне группы |
| `KB_SOURCE` | | база знаний: путь к XLSX (по умолчанию `kb/knowledge_base.xlsx`), папка с CSV или ссылка на Google Таблицу в формате XLSX |
| `KB_REFRESH_MIN` | | как часто перечитывать базу по ссылке, мин (по умолчанию 5) |
| `DATA_FILE` | | файл состояния (по умолчанию `data/state.json`) |
| `WEBHOOK_URL`, `WEBHOOK_SECRET` | | режим webhook (нужен HTTPS-домен); без них — long polling |
| `PORT` | | порт HTTP: `/health` и `/telegram` (webhook) |

Токен храните только в `.env` или в настройках хостинга, не в git.

## 3. Варианты размещения

### A. VPS / сервер (рекомендуется, Казахстан или любой)

Ubuntu 22.04+, 512 МБ RAM достаточно.

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs
sudo useradd -r -m -d /opt/rockethand-bot rhbot
sudo -u rhbot git clone <адрес репозитория> /opt/rockethand-bot
cd /opt/rockethand-bot && sudo -u rhbot cp .env.example .env && sudo -u rhbot nano .env
sudo -u rhbot npm test
sudo cp deploy/rockethand-bot.service /etc/systemd/system/
sudo systemctl enable --now rockethand-bot
journalctl -u rockethand-bot -f      # журнал работы
```

Служба перезапускается автоматически при сбое и после перезагрузки сервера — это и обеспечивает круглосуточную работу. Long polling не требует домена и открытых портов.

### B. Docker

```bash
cp .env.example .env   # заполнить
docker compose -f deploy/docker-compose.yml up -d --build
```

Папки `data/` (обращения) и `kb/` (база знаний) подключены как тома: базу можно править на сервере без пересборки.

### C. Облачный хостинг (Render, Railway, Fly.io и т. п.)

- Тип сервиса — **Background Worker** (long polling), команда `node index.js`, переменные из таблицы выше.
- Если доступен только Web Service: задайте `PORT` и `WEBHOOK_URL=https://<адрес сервиса>` — бот сам зарегистрирует webhook, проверка доступности — `/health`.
- На бесплатных тарифах файловая система может очищаться: базу знаний держите в Google Таблице (`KB_SOURCE` = ссылка), а `DATA_FILE` — на подключённом диске.

## 4. Мониторинг

- `GET /health` (при заданном `PORT`) → `{"ok":true,...}` — подключите к UptimeRobot / Zabbix / любой проверке доступности.
- Журнал: `journalctl -u rockethand-bot` или `docker compose logs`.
- В группе поддержки: `/stats` — статистика, `/open` — открытые обращения.

## 5. Резервные копии

Ежедневно копируйте `data/state.json` (обращения, языки пользователей, статистика) и `kb/`:
```bash
0 3 * * * tar czf /backup/rhbot-$(date +\%F).tgz -C /opt/rockethand-bot data kb
```

## 6. Обновление

```bash
cd /opt/rockethand-bot && sudo -u rhbot git pull && sudo -u rhbot npm test && sudo systemctl restart rockethand-bot
```

## 7. Передача доступов заказчику

По критериям приёмки заказчику передаются:
- исходный код (этот репозиторий);
- бот: в @BotFather `/mybots` → бот → **Transfer Ownership** на аккаунт заказчика (нужна двухэтапная аутентификация у обоих) — или бот сразу создаётся заказчиком, а токен передаётся исполнителю на время настройки;
- сервер/хостинг: учётная запись заказчика, исполнитель удаляет свой доступ после приёмки;
- группа поддержки: владелец — заказчик;
- после передачи токен перевыпускается (`/revoke` в @BotFather) и заменяется в `.env`.
