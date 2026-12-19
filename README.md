## 1. Personal Finance Tracking

## 2. Описание проекта:
Personal Finance Tracking - REST API для системы учёта личных финансов, созданный с использованием Node.js, Express, 
PostgreSQL (через Prisma ORM). Этот проект предназначен для демонстрации по профессиональному модулю ПМ4 
«Разработка браузерных приложений», результаты обучения РО 4.2–4.5.
Он включает в себя управление с транзакциями, пользователями, счётами и категориями.

## 3. Функциональность:
- Полный REST API для транзакций, счётов и категорий
- База данных PostgreSQL с использованием Prisma ORM
- Корректная завершение работы и обработки ошибок
- Регистрация и аутентификация пользователей
- JWT авторизация
- Управление счетами
- Управление категориями
- Учёт доходов и расходов
- Разграничение доступа по ролям user/admin

API предназначен для тестирования через Postman или Thunder Client.

## 4. Стек технологий
- Node.js, JavaScript (ES Modules), Express.js.
- PostgreSQL для постоянного хранения данных.
- Prisma ORM для описание моделей и операций базой данных.
- Git и GitHub: исходный код доступен по ссылке на репозиторий.
- README.md с инструкциями по установке, запуску, настройке БД и использованию API.

## 5. Развертывание
API развернут на Render:

https://personal-finance-tracking-nno3.onrender.com

> Render Free Tier может переводить сервис в режим сна.
> Первый запрос может выполняться до 60 секунд.

## 6. ER Diagran
![ER Diagram](docs/er-diagram.jpeg)

## 7. Модели базы данных  

```text
// ./prisma/schema.prisma

model User {
  id            Int      @id @default(autoincrement())
  name          String
  email         String   @unique
  passwordHash  String   @map("password_hash")
  role          String   @default("user")
  accounts      Account[]
  transactions  Transaction[]

  @@map("users")
}

model Account {
  id            Int @id @default(autoincrement())
  name          String
  balance       Decimal @default(0)
  userId        Int  @map("user_id")
  transactions  Transaction[]
  user          User @relation(fields: [userId], references: [id])

  @@map("accounts")
}

model Category {
  id            Int @id @default(autoincrement())
  name          String @unique
  transactions  Transaction[]

  @@map("categories")
}

model Transaction {
  id            Int @id @default(autoincrement())
  amount        Decimal
  description   String?
  type          String
  userId        Int  @map("user_id")
  accountId     Int  @map("account_id")
  categoryId    Int  @map("category_id")
  createdAt     DateTime @default(now()) @map("created_at")
  user          User @relation(fields: [userId], references: [id])
  account       Account @relation(fields: [accountId], references: [id])
  category      Category @relation(fields: [categoryId], references: [id])

  @@map("transactions")
}
```

## 8. Структура проекта

```text
.personal_finance_tracking/
├── docs/
    ├── er-diagram.png      # ER-диаграмма Базы Данных
├── prisma/
│   ├── schema.prisma       # Модели Базы Данных
│   └── migrations/         # Миграции Prisma
    └── seed.js             # Тестовые данные
│
├── src/
    └── config              # Подключение PrismaPg и PrismaClient
│   ├── controllers/        # Контроллеры
│   ├── middlewares/        # JWT и RBAC middleware
    ├── routes/             # Маршруты API
│   ├── services/           # Бизнес-логика
    └── utils/              # Централизованная обработка ошибок
    ├── validators/         # Валидация
│   └── app.js              # Точка входа приложения
│
├── .env                    # Переменные среды
├── .env.example            # Пример конфигурации
├── .gitignore              # Исключение Git
├── package.json            # Зависимости и npm-скрипты
├── package-lock.json       # Фиксация и версия зависимостей
└── README.md               # Документация проекта
├── prisma7.config.ts       # Конфигурация Prisma
```

## 9. Начало работы
Предварительные условия
- Node.js (рекомендуется версия 24+)
- База данных PostgreSQL
- npm

## 10. Настройка

10.1. Клонируйте репозиторий:
```bash
git clone https://github.com/Shadow-product/personal_finance_tracking
cd personal_finance_tracking
```

10.2. Установить зависимости:
```bash
npm install
```

10.3. Настройка переменных среды:
Скопируйте .env.example и вставьте локально файл .env и обновите DATABASE_URL для вашего экземпляра PostgreSQL.

10.4. Выполнить миграции базы данных:
```bash
npx prisma migrate dev
```
10.5. Для проверки заполните базу данных тестовыми данными:
```bash
npx prisma@7 db seed
```

10.6. Запустить сервер разработки:
```bash
npm run dev
```

Приложение будет доступно по адресу http://localhost:3000

## 11. JWT Аутенфикация
API использует JWT (JSON Web Token) для доступа к защищённым маршрутам.

### Регистрация пользователя

Выполните регистрацию:

POST /api/auth/register

Request Body:

``` json
{
    "name": "Aleksandr Volkov",
    "email": "aleksandr@example.com",
    "password": "passwordexample1234"
}
```

Успешный ответ:

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "aleksandr@example.com",
    "role": "user"
  }
}
```

### Получение токена

Выполните вход:

POST /api/auth/login

Request Body:

```json
{
  "email": "user@example.com",
  "password": "passwordexample1234"
}
```

Успешный ответ:

```json
{
  "user": {
    "id": 1,
    "name": "Aleksandr Volkov",
    "email": "aleksandr@example.com",
    "role": "user"
  },
  "accessToken": "<JWT>"
}
```
### Использование токена

Для защищённых маршрутов добавьте заголовок:

```text
Authorization: Bearer <accessToken>
```

Пример:

```text
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

## 12. Матрица ролей

| Endpoint | Guest | User | Admin |
|-----------|:-----:|:----:|:-----:|
| POST /api/auth/register | ✅ | ✅ | ✅ |
| POST /api/auth/login | ✅ | ✅ | ✅ |
| GET /api/auth/me | ❌ | ✅ | ✅ |
| GET /api/users | ❌ | ❌ | ✅ |
| GET /api/users/me | ❌ | ✅ | ✅ |
| GET /api/accounts | ❌ | ✅ | ✅ |
| GET /api/accounts/:id | ❌ | ✅ | ✅ |
| POST /api/accounts | ❌ | ✅ | ✅ |
| PATCH /api/accounts/:id | ❌ | ✅ | ✅ |
| DELETE /api/accounts/:id | ❌ | ✅ | ✅ |
| GET /api/categories | ❌ | ✅ | ✅ |
| GET /api/categories/:id | ❌ | ✅ | ✅ |
| POST /api/categories | ❌ | ✅ | ✅ |
| PATCH /api/categories/:id | ❌ | ✅ | ✅ |
| DELETE /api/categories/:id | ❌ | ✅ | ✅ |
| GET /api/transactions | ❌ | ✅ | ✅ |
| GET /api/transactions/:id | ❌ | ✅ | ✅ |
| POST /api/transactions | ❌ | ✅ | ✅ |
| PATCH /api/transactions/:id | ❌ | ✅ | ✅ |
| DELETE /api/transactions/:id | ❌ | ✅ | ✅ |
```
### Обозначения

✅ — доступ разрешён

❌ — доступ запрещён

Guest — неавторизованный пользователь

User — авторизованный пользователь с ролью `user`

Admin — авторизованный пользователь с ролью `admin`

```
## 13. REST API
- GET / - корень маршрута

- GET /api/transactions/ - Список транзакций
- GET /api/transactions/:id - Получить транзакцию по ID
- POST /api/transactions/ - Создание транзакции
- PATCH /api/transactions/:id - Частичное изменение транзакции
- DELETE /api/transactions/:id - Удаление транзакции

- GET /api/categories/ - Список категорий
- GET /api/categories/:id - Получить категорию по ID
- POST /api/categories/ - Создание категории
- PATCH /api/categories/ - Частичное изменение категории
- DELETE /api/categories/:id - Удаление категории

- GET /api/accounts/ - Список счётов
- GET /api/accounts/:id - Получить счёт по ID
- POST /api/accounts/ - Создание счёта
- PATCH /api/accounts/ - Частичное изменение счёта
- DELETE /api/accounts/:id - Удаление счёта

- GET /api/users/ - Список всех пользователей
- GET /api/users/me - Получить информацию о пользователя

- POST /api/auth/register - Создать пользователя
- POST /api/auth/login - Войти в аккаунт
- GET /api/auth/me - Получить информацию о пользователе (роль)

## 14. Документация API

**Base URL:**

```text
https://personal-finance-tracking-nno3.onrender.com/
```

## GET /

**Назначение:**

Вывод корня маршрута.

**Доступ:**

Публичный.

**Headers:**

```text
Content-Type: application/json
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "REST API для системы учёта личных финансов (Personal Finance Tracking)"
}
```

---

## Транзакции

### GET /api/transactions/

**Назначение:**

Получение списка транзакций текущего пользователя.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
[
  {
    "id": 1,
    "amount": 15000,
    "description": "Покупка продуктов",
    "type": "expense",
    "userId": 1,
    "accountId": 1,
    "categoryId": 2,
    "createdAt": "2026-12-01T17:59:09.050Z",
    "account": {
       "id": 1,
       "name": "Основная карта Kaspi",
       "balance": "450000",
       "userId": 1
    },
    "category": {
        "id": 2,
        "name": "Продукты"
    }
  },
  {
    "id": 2,
    "amount": 100000,
    "description": "Зарплата",
    "type": "income",
    "userId": 2,
    "accountId": 2,
    "categoryId": 3,
    "createdAt": "2026-12-01T17:59:09.050Z",
    "account": {
       "id": 2,
       "name": "Основная карта Kaspi",
       "balance": "450000",
       "userId": 1
    },
    "category": {
        "id": 1,
        "name": "Зарплата"
    }
  },
]
```

### GET /api/transactions/:id

**Назначение:**

Получение транзакции по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
  {
    "id": 1,
    "amount": 15000,
    "description": "Покупка продуктов",
    "type": "expense",
    "userId": 1,
    "accountId": 1,
    "categoryId": 2,
    "createdAt": "2026-12-01T17:59:09.050Z",
    "account": {
       "id": 1,
       "name": "Основная карта Kaspi",
       "balance": "450000",
       "userId": 1
    },
    "category": {
        "id": 2,
        "name": "Продукты"
    }
  },
```

### POST /api/transactions/

**Назначение:**

Создание новой транзакции.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "amount": 7000,
  "description": "Покупка напитка",
  "type": "expense",
  "accountId": 1,
  "categoryId": 2
}
```

**Response 201 Created:**

```json
{
  "id": 3,
  "amount": 7000,
  "description": "Покупка напитка", 
  "type": "expense",
  "userId": 2,
  "accountId": 1,
  "categoryId": 2,
  "createdAt": "2026-12-02T12:06:23.214Z",
  "account": {
    "id": 1,
    "name": "Основной счёт",
    "balance": 500000,
    "userId": 2
  }, 
  "category": {
    "id": 2,
    "name": "Продукты"
  }
}
```

### PATCH /api/transactions/:id

**Назначение:**

Частичное изменение существующей транзакции.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "amount": 18000,
  "description": "Покупка продуктов и бытовых товаров"
}
```

**Response 200 OK:**

```json
{
    "id": 3,
    "amount": 18000,
    "description": "Покупка продуктов и бытовых товаров",
    "type": "expense",
    "userId": 2,
    "accountId": 3,
    "categoryId": 1,
    "createdAt": "2026-12-01T17:59:09.050Z",
    "account": {
        "id": 1,
        "name": "Основной счёт",
        "balance": "500000",
        "userId": 2
    },
    "category": {
        "id": 2,
        "name": "Продукты"
    }
}
```

### DELETE /api/transactions/:id

**Назначение:**

Удаление транзакции по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "message": "Transaction deleted successfully",
  "transactions": {
    "id": 3, 
    "amount": 18000,
    "type": "expense",
    "userId": 2,
    "accountId": 3,
    "categoryId": 1,
    "createdAt": "2026-12-01T17:59:09.050Z",
  }
}
```

---

## Категории

### GET /api/categories/

**Назначение:**

Получение списка категорий текущего пользователя.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
[
  {
    "id": 1,
    "name": "Зарплата",
  },
  {
    "id": 2,
    "name": "Продукты",
  }
]
```

### GET /api/categories/:id

**Назначение:**

Получение категории по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "id": 2,
  "name": "Продукты",
} 
```

### POST /api/categories/

**Назначение:**

Создание новой категории.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Транспорт",
}
```

**Response 201 Created:**

```json
{
  "id": 3,
  "name": "Транспорт",
}
```

### PATCH /api/categories/:id

**Назначение:**

Частичное изменение существующей категории.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Общественный транспорт"
}
```

**Response 200 OK:**

```json
{
  "id": 3,
  "name": "Общественный транспорт",
}
```

### DELETE /api/categories/:id

**Назначение:**

Удаление категории по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "message": "Category deleted successfully",
  "category": {
    "id": 3,
    "name": "Общественный транспорт"
  }
}
```

---

## Счета

### GET /api/accounts/

**Назначение:**

Получение списка счетов текущего пользователя.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
[
  {
    "id": 1,
    "name": "Основной счёт",
    "balance": 500000,
    "user": {
        "id": 2,
        "name": "Aleksandr Volkov",
        "email": "aleksandr@example.com",
        "role": "user"
    }
  }
]
```

### GET /api/accounts/:id

**Назначение:**

Получение счёта по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "id": 1,
  "name": "Основной счёт",
  "balance": 500000,
  "userId": 1
}
```

### POST /api/accounts/

**Назначение:**

Создание нового счёта.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Накопительный счёт",
  "balance": 100000,
  "userId": 1
}
```

**Response 201 Created:**

```json
{
  "id": 3,
  "name": "Накопительный счёт",
  "balance": 100000,
  "userId": 1
}
```

### PATCH /api/accounts/:id

**Назначение:**

Частичное изменение существующего счёта.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Основной банковский счёт",
  "balance": 550000
}
```

**Response 200 OK:**

```json
{
  "id": 1,
  "name": "Основной банковский счёт",
  "balance": 550000,
  "userId": 1
}
```

### DELETE /api/accounts/:id

**Назначение:**

Удаление счёта по ID.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "message": "Account deleted successfully",
  "account": {
    "id": 1,
    "name": "Основной банковский счёт",
    "balance": 550000,
    "userId": "1"
  }
}
```

---

## Пользователи

### GET /api/users/

**Назначение:**

Получение списка всех пользователей.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
[
  {
    "id": 1,
    "email": "aleksandr@example.com",
    "role": "user"
  },
  {
    "id": 2,
    "email": "ivan@example.com",
    "role": "user"
  }
]
```

### GET /api/users/me

**Назначение:**

Получение информации о текущем авторизованном пользователе.

**Доступ:**

Приватный.

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "id": 1,
  "name": "Aleksandr Vokov",
  "email": "aleksandr@example.com",
  "role": "user"
}
```

---

## Авторизация

### POST /api/auth/register

**Назначение:**

Регистрация нового пользователя.

**Доступ:**

Публичный.

**Headers:**

```text
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Aleksandr Volkov",
  "email": "aleksandr@example.com",
  "password": "passwordexample1234"
}
```

**Response 201 Created:**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "aleksandr@example.com",
    "role": "user"
  }
}
```

### POST /api/auth/login

**Назначение:**

Вход пользователя и получение JWT-токена.

**Доступ:**

Публичный.

**Headers:**

```text
Content-Type: application/json
```

**Request Body:**

```json
{
  "email": "aleksandr@example.com",
  "password": "passwordexample1234"
}
```

**Response 200 OK:**

```json
{
  "user": {
    "id": 1,
    "email": "aleksandr@example.com",
    "role": "user"
  },
  "accessToken": "<JWT>"
}
```

**Response 401 Unauthorized:**

```json
{
  "error": "Incorrect email address or password"
}
```

### GET /api/auth/me

**Назначение:**

Получение информации об авторизованном пользователе, включая его роль.

**Доступ:**

Приватный (требуется JWT).

**Headers:**

```text
Authorization: Bearer <JWT>
```

**Request Body:** отсутствует.

**Response 200 OK:**

```json
{
  "id": 1,
  "role": "user"
}
```

**Response 401 Unauthorized:**

```json
{
  "error": "Authentication required"
}
```

---

## Общие HTTP-коды ответов

| Код | Назначение |
|---|---|
| 200 OK | Запрос успешно выполнен |
| 201 Created | Ресурс успешно создан |
| 400 Bad Request | Ошибка валидации данных |
| 401 Unauthorized | Отсутствует или недействителен JWT |
| 403 Forbidden | Недостаточно прав доступа |
| 404 Not Found | Запрашиваемый ресурс не найден |
| 500 Internal Server Error | Внутренняя ошибка сервера |

**Примечанwие:** Все примеры запросов и ответов 
приведены для демонстрации структуры API. 

## 15. Примеры ошибки 401 Unauthorized

### Запрос без JWT-токена

Запрос:
```http
GET /api/accounts/
```

Ответ:

Код состояния: 401 Unauthorized
```json
{
  "error": "Authenfication required"
}
```

### Запрос с недействительным JWT-токеном

Запрос:
```http
GET /api/accounts/
Authorization: Bearer invalid_token
```

Ответ:

Код состояния: 401 Unauthorized
```json
{
  "error": "Invalid token"
}
```

## 16. Примеры ошибки 403 Forbidden

### Ограничение доступа для пользователя с ролью user

Пользователь с ролью user пытается получить доступ к маршруту со списком всех пользователей.

Запрос:
```http
GET /api/users/
Authorization: Bearer <user_token>
```

Ответ:

Код состояния: 403 Forbidden
```json
{
  "error": "Forbidden"
}
```

## 17. Примечания по безопасности (Security Notes)

В проекте используется JWT-аутентификация и ролевая система авторизации для защиты API-маршрутов и пользовательских данных.

### Переменные окружения (Environment Variables)

Конфиденциальная информация хранится в переменных окружения и не публикуется в репозитории GitHub.

Следующие данные не должны попадать в репозиторий:

- Файлы `.env`, содержащие реальные значения переменных окружения.
- Секретные ключи JWT.
- Пароли базы данных и строки подключения к базе данных.
- Пароли пользователей.
- Токены доступа и другие данные для аутентификации.

В проекте предусмотрен файл `.env.example`, который содержит шаблон необходимых переменных окружения:

```env
DATABASE_URL=
JWT_SECRET=
JWT_ISSUER=
JWT_AUDIENCE=
JWT_EXPIRES_IN=
PORT=3000
```

Реальные значения переменных настраиваются локально или в параметрах окружения платформы Render при развертывании проекта.

### Аутентификация и авторизация (Authentication and Authorization)

- Перед сохранением пароли пользователей проходят безопасное хеширование.
- Для аутентификации пользователей используются JWT-токены.
- Доступ к защищённым API-маршрутам предоставляется только при наличии действительного JWT-токена.
- Ролевая система авторизации ограничивает доступ к маршрутам в соответствии с правами пользователя.
- Отсутствие, недействительность или истечение срока действия JWT-токена не должны предоставлять доступ к защищённым маршрутам.

### Коды ответов, связанные с безопасностью (HTTP Security Responses)

Для контроля доступа API использует следующие HTTP-статусы:

- `401 Unauthorized` — возвращается, если JWT-токен отсутствует, недействителен или срок его действия истёк.
- `403 Forbidden` — возвращается, если пользователь успешно прошёл аутентификацию, но не обладает необходимыми правами для выполнения запрашиваемого действия.

### 18. Тестовые данные (Test Data)

- Примеры пользователей и паролей, используемые во время разработки, предназначены только для тестирования.
- Реальные учётные данные пользователей и их личная финансовая информация не должны публиковаться в репозитории.
- Секретные данные, используемые в рабочей среде, должны храниться в защищённых переменных окружения.

### 19. Автор и Адрес:
- ФИО и Группа/Курc: ФИО: Атаниязов Амангельды Чингизович и Группа: 16 РПО/25 / Курс: 2.
- Адрес: Хекслет колледж г.Алматы ул.Маметова 67.
