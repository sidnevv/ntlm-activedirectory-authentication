# 🏢 Corporate Auth Service (NTLM + Active Directory)

Backend-сервис авторизации для корпоративной сети Windows-домена.

Использует:
- NTLM (Windows Integrated Authentication)
- Active Directory (LDAP)
- MySQL (Sequelize)
- Express Session (через Sequelize Store)
- TypeScript
- Winston (логирование)
- Role-based access control (RBAC)

---

# 🚀 Основной функционал

- 🔐 Автоматическая авторизация через Windows домен (NTLM)
- 👤 Получение пользователя из Active Directory
- 🧠 Проверка блокировки аккаунта (AD `userAccountControl`)
- 👥 Проверка членства в доменных группах
- 🎭 Маппинг AD групп → роли приложения
- 💾 Хранение сессий в MySQL (Sequelize Store)
- 📊 Аудит логинов и действий пользователей
- 🪵 Разделённое логирование (auth / ldap / access / error)
- ⏱ Периодическая валидация сессий в AD

---

# 🧱 Архитектура

```text
Client (Browser)
    ↓ NTLM
Express Middleware
    ↓
AuthService
    ↓
ActiveDirectoryService (LDAP)
    ↓
Active Directory

Session
    ↓
Sequelize Session Store
    ↓
MySQL
```

---

# 📦 Технологии

- Node.js 18+
- Express
- TypeScript 5+
- Sequelize ORM
- MySQL
- ActiveDirectory (LDAP)
- express-ntlm
- express-session
- Winston
- ts-node / tsx (dev)

---

# 📁 Структура проекта

```text
src/
├── config/           # конфиги (DB, AD, session)
├── constants/        # группы и роли
├── controllers/      # HTTP контроллеры
├── middleware/       # auth, ntlm, session
├── models/           # Sequelize модели
├── routes/           # маршруты
├── services/         # бизнес-логика (AD, auth)
├── stores/           # Sequelize session store
├── utils/            # logger, mapper
├── types/            # TS типы
├── jobs/             # cron задачи
└── app.ts
└── server.ts

logs/
```

---

# ⚙️ Установка

```bash
npm install
```
---

# 🧪 Запуск в dev режиме

```bash
npm run dev
```
---

# 🏗 Сборка

```bash
npm run build
```
---

# ▶️ Запуск production

```bash
npm run start
```

---

# 🧾 ENV переменные
Создай .env:

```dotenv
PORT=5000

SESSION_SECRET=supersecret

DB_HOST=localhost
DB_PORT=3306
DB_NAME=app
DB_USER=root
DB_PASSWORD=password

LDAP_URL=ldap://dc.company.local
LDAP_BASE_DN=DC=company,DC=local
LDAP_USER=ldap_reader
LDAP_PASSWORD=password

AD_DOMAIN=COMPANY
AD_CONTROLLER=ldap://dc.company.local

SESSION_CHECK_INTERVAL=300000
```

---

# 🔐 Авторизация

1. Автоматическая NTLM авторизация

Пользователь входит автоматически через Windows домен:

```text
DOMAIN\username
```

2. Проверки при входе

Сервис проверяет:

- существует ли пользователь в AD
- не заблокирован ли аккаунт
- есть ли доступные группы

3. Пример ответа `/api/v1/auth/me`

```json
{
  "login": "ivanov",
  "displayName": "Иванов Иван",
  "email": "ivanov@company.local",
  "department": "IT",
  "title": "Developer",
  "groups": ["APP_USERS", "APP_ADMIN"],
  "roles": ["USER", "ADMIN"]
}
```